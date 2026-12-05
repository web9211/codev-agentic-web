-- ============================================================
-- CODEV DATABASE
-- File: codev_db.sql
-- Purpose: Database structure and example queries for Codev
-- ============================================================
--
-- Codev is a community platform with an agentic control center.
-- This database supports accounts, profiles, community posts,
-- articles, memberships, payments and AI usage tracking.
--
-- This file contains schema and example queries only.
-- It does not contain actual user records or credentials.
--
-- Import:
-- mariadb -u root < codev_db.sql
--
-- ============================================================

CREATE DATABASE IF NOT EXISTS codev_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE codev_db;


-- ============================================================
-- 1. user_account
-- Purpose:
-- Stores the core account identity and login-related fields.
-- Each account has a unique email and session identifier.
-- ============================================================

CREATE TABLE IF NOT EXISTS user_account (
    user_id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    pass VARCHAR(255) NOT NULL,
    sessionId VARCHAR(255) DEFAULT NULL,

    PRIMARY KEY (user_id),
    UNIQUE KEY uq_user_email (email),
    UNIQUE KEY uq_user_session (sessionId)
) ENGINE=InnoDB;


-- ============================================================
-- 2. user_profile
-- Purpose:
-- Stores additional profile information separately from
-- the core account, including bio, location and avatar.
-- Each user can have one profile.
-- ============================================================

CREATE TABLE IF NOT EXISTS user_profile (
    profile_id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    bio TEXT DEFAULT NULL,
    location VARCHAR(150) DEFAULT NULL,
    avatar_url VARCHAR(2048) DEFAULT NULL,
    updated_at TIMESTAMP NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (profile_id),
    UNIQUE KEY uq_profile_user (user_id)
) ENGINE=InnoDB;


-- ============================================================
-- 3. posts
-- Purpose:
-- Stores community offers and requests.
-- Posts are intended for the community by default.
-- Examples: sharing food, requesting help or offering skills.
-- ============================================================

CREATE TABLE IF NOT EXISTS posts (
    post_id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    type ENUM('offer', 'request') NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    location VARCHAR(150) DEFAULT NULL,
    image_url VARCHAR(2048) DEFAULT NULL,
    expires_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    is_public TINYINT(1) NOT NULL DEFAULT 1,

    PRIMARY KEY (post_id),
    KEY idx_posts_user (user_id),
    KEY idx_posts_type (type),
    KEY idx_posts_category (category),
    KEY idx_posts_created (created_at)
) ENGINE=InnoDB;


-- ============================================================
-- 4. articles
-- Purpose:
-- Stores article metadata and its Confluence references.
-- Article title and body are managed in Confluence.
-- This table stores tags, page ID, URL and visibility.
-- ============================================================

CREATE TABLE IF NOT EXISTS articles (
    article_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    tags LONGTEXT NOT NULL,
    confluence_page_id VARCHAR(100) NOT NULL,
    confluence_url VARCHAR(1000) DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    is_public TINYINT(1) NOT NULL DEFAULT 1,

    PRIMARY KEY (article_id),
    KEY idx_articles_user (user_id),
    UNIQUE KEY uq_confluence_page (confluence_page_id)
) ENGINE=InnoDB;


-- ============================================================
-- 5. commonly_memberships
-- Purpose:
-- Tracks each user's membership plan and expiry.
-- Supports FREE and paid membership functionality.
-- ============================================================

CREATE TABLE IF NOT EXISTS commonly_memberships (
    user_id BIGINT NOT NULL,
    plan VARCHAR(12) NOT NULL DEFAULT 'FREE',
    expires_at DATETIME DEFAULT NULL,
    updated_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (user_id)
) ENGINE=InnoDB;


-- ============================================================
-- 6. commonly_payments
-- Purpose:
-- Stores payment records associated with PayPal orders.
-- Tracks payment status, amount, currency and capture dates.
-- ============================================================

CREATE TABLE IF NOT EXISTS commonly_payments (
    payment_id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    paypal_order_id VARCHAR(80) NOT NULL,
    paypal_capture_id VARCHAR(100) DEFAULT NULL,
    amount DECIMAL(12,2) NOT NULL,
    currency CHAR(3) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'CREATED',
    membership_granted_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    captured_at DATETIME DEFAULT NULL,

    PRIMARY KEY (payment_id),
    KEY idx_payments_user (user_id),
    UNIQUE KEY uq_paypal_order (paypal_order_id)
) ENGINE=InnoDB;


-- ============================================================
-- 7. commonly_ai_usage
-- Purpose:
-- Tracks how many AI requests a user makes each day.
-- Supports daily AI usage limits and membership-based access.
-- ============================================================

CREATE TABLE IF NOT EXISTS commonly_ai_usage (
    user_id BIGINT NOT NULL,
    usage_date DATE NOT NULL,
    request_count INT NOT NULL DEFAULT 0,

    PRIMARY KEY (user_id, usage_date)
) ENGINE=InnoDB;


-- ============================================================
-- USEFUL DATABASE COMMANDS
-- Run these separately when inspecting the database.
-- ============================================================

-- List databases:
-- SHOW DATABASES;

-- Select Codev database:
-- USE codev_db;

-- List all tables:
-- SHOW TABLES;

-- Inspect a table:
-- DESCRIBE posts;

-- Inspect the full table definition:
-- SHOW CREATE TABLE posts;


-- ============================================================
-- EXAMPLE APPLICATION QUERIES
-- These demonstrate how Codev can use its database.
-- ============================================================

-- 1. Count registered accounts:
-- SELECT COUNT(*) AS total_accounts
-- FROM user_account;

-- 2. Retrieve public community posts:
-- SELECT post_id, title, description, type, category, location
-- FROM posts
-- WHERE is_public = 1
--   AND (expires_at IS NULL OR expires_at > NOW())
-- ORDER BY created_at DESC;

-- 3. Count offers and requests:
-- SELECT type, COUNT(*) AS total
-- FROM posts
-- WHERE is_public = 1
-- GROUP BY type;

-- 4. Retrieve public article references:
-- SELECT article_id, tags, confluence_url, created_at
-- FROM articles
-- WHERE is_public = 1
-- ORDER BY created_at DESC;

-- 5. Check a user's membership:
-- SELECT user_id, plan, expires_at
-- FROM commonly_memberships
-- WHERE user_id = 1;

-- 6. Check payment status totals:
-- SELECT status, COUNT(*) AS total
-- FROM commonly_payments
-- GROUP BY status;

-- 7. Check daily AI usage:
-- SELECT user_id, usage_date, request_count
-- FROM commonly_ai_usage
-- WHERE usage_date = CURDATE();

-- 8. Calculate total AI requests per day:
-- SELECT usage_date, SUM(request_count) AS total_requests
-- FROM commonly_ai_usage
-- GROUP BY usage_date
-- ORDER BY usage_date DESC;

-- 9. Retrieve a user's profile:
-- SELECT user_id, bio, location, avatar_url
-- FROM user_profile
-- WHERE user_id = 1;


-- ============================================================
-- DATABASE STRUCTURE SUMMARY
-- ============================================================
--
-- user_account          -> Account identity and login fields
-- user_profile          -> Additional user profile information
-- posts                 -> Community offers and requests
-- articles              -> Article metadata and Confluence links
-- commonly_memberships  -> Membership plan and expiry
-- commonly_payments     -> PayPal payment tracking
-- commonly_ai_usage     -> Daily AI request tracking
--
-- ============================================================
