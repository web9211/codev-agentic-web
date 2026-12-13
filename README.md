# codev

An agent-enabled developer platform connecting technical knowledge, collaboration, and intelligent workflows.

codev brings developer collaboration, technical knowledge management, and AI-assisted application workflows into one unified platform.

Developers can publish and discover community contributions, create and manage technical articles, and interact with application capabilities through a natural-language Control Center powered by a coordinating agent and specialised agents.

A central part of codev is its integration with Atlassian Confluence. Through an Atlassian Forge macro, developer articles managed through codev can be discovered and explored directly inside Confluence pages. This connects a dedicated developer knowledge experience with an established collaborative documentation environment.

The platform also explores agent interoperability through its multi-agent architecture and consent-based interaction with an independent external agent, Agent Atlas.

Project links

- Live platform: https://codev-agentic-web.onrender.com
- Source code: https://github.com/web9211/codev-agentic-web
- Agent manifest: https://codev-agentic-web.onrender.com/agent-manifest.json
- Agent network configuration: https://codev-agentic-web.onrender.com/codev.network.json

---

## 1. Project Overview

codev is a full-stack developer platform designed to connect three important parts of the software development experience:

- Developer collaboration: A structured environment for sharing offers, requesting assistance, and discovering community contributions.
- Technical knowledge: A dedicated developer article system connected to Atlassian Confluence.
- Agent-assisted workflows: A natural-language Control Center that coordinates specialised agents to perform supported application operations.

Rather than treating AI as an isolated chatbot, codev integrates agent capabilities into its application architecture. Users can interact with supported platform functionality through natural-language instructions while retaining access to conventional interfaces.

The platform's knowledge experience is particularly important. Technical articles are managed through codev and connected to Confluence, where the "codev-articles" Forge macro makes developer knowledge available within Confluence pages.

The result is a platform that combines developer collaboration, knowledge discovery, documentation integration, and controlled agent execution.

## 2. Product Vision and Engineering Principles

Software teams work across multiple environments to exchange technical knowledge, coordinate contributions, maintain documentation, and complete application tasks.

These activities are often distributed across separate tools and interfaces. codev explores a more connected approach by bringing developer collaboration, technical knowledge, and agent-assisted application operations into one environment.

Its engineering approach is guided by five principles.

### 2.1 Unified Developer Experience

Developer collaboration, technical articles, member activity, and supported application-management operations are accessible through a consistent workspace.

### 2.2 Knowledge Connected to Existing Workflows

Technical knowledge should be useful wherever developers work.

The Confluence integration connects codev's article experience with Atlassian's documentation environment, allowing developer articles to be explored directly within Confluence pages.

### 2.3 Agents That Perform Supported Application Operations

The Control Center is designed to do more than generate conversational responses.

It interprets user requests, delegates appropriate tasks to specialist agents, and invokes registered application actions backed by the Codev backend.

### 2.4 Interoperability With Defined Boundaries

codev supports interaction with an independent external agent, Agent Atlas.

External communication follows an explicit consent process, and external responses cannot override codev's application rules or authenticated operations.

### 2.5 User Authority and Verifiable Execution

Agent operations remain subject to application authentication, ownership checks, validation, and confirmation requirements.

The backend remains the source of truth for application state and operation results.

## 3. Core Platform Capabilities

### 3.1 Developer Workspace

The main workspace provides access to the platform's principal areas:

- Home and Explore
- Offers and Requests
- Technical Articles
- My Activity
- Developer Profile
- Agentic Control Center

### 3.2 Developer Collaboration

Members can publish:

- Offers: Assistance, skills, or resources they can contribute.
- Requests: Assistance, resources, or knowledge they need.

These structured community posts support discovery and collaboration between developers.

### 3.3 Technical Knowledge and Articles

codev provides a dedicated environment for creating, discovering, and managing developer-focused technical articles.

The article system connects application metadata and article workflows with Atlassian Confluence, where the article content is maintained.

### 3.4 Atlassian Confluence Integration

The "codev-articles" Forge macro brings codev's developer article experience directly into Confluence pages.

The implemented macro supports:

- Retrieving developer articles through the Codev backend.
- Searching article titles, authors, tags, and content.
- Filtering articles by topic.
- Viewing article previews.
- Expanding article content.
- Loading additional articles through pagination.
- Opening the full article in Confluence.

This integration connects codev's developer knowledge environment with the documentation tools used by software teams.

### 3.5 Agentic Control Center

The Control Center provides a natural-language interface for interacting with supported platform operations.

Its implemented capabilities include:

- Retrieving and displaying supported community posts.
- Creating, updating, and deleting supported posts.
- Retrieving and managing supported technical articles.
- Managing supported profile information.
- Displaying relevant dashboard content.

Requests are routed through registered application actions and authenticated backend APIs.

### 3.6 Multi-Agent Coordination

codev uses a coordinating agent and specialist agents to separate responsibilities.

The front agent interprets user requests and delegates post-related and article-related tasks to their respective specialists.

This architecture separates task coordination from the application operations used to complete the work.

### 3.7 Agent Atlas Interoperability

codev can interact with Agent Atlas as an independent external agent.

The integration supports consent-based requests for appropriate agent discovery, comparison, and evaluation tasks.

The external agent operates independently and does not inherit codev's authenticated application actions.

### 3.8 codev PLUS and AI-Assisted Features

codev PLUS provides expanded platform functionality, including the AI-assisted post creator.

The platform also includes membership management, AI usage tracking, and PayPal payment workflows.

## 4. Reviewer Access and Demonstration Guide

This section provides reviewers with a starting point for exploring the working platform and its integrations.

### 4.1 Platform Access

Live application:
https://codev-agentic-web.onrender.com

A dedicated demonstration account is provided for evaluating the platform's supported PLUS functionality.

Detail| Access
Demo email| "user@gmail.com"
Demo password| "12345678"
Membership| PLUS

Use a dedicated demonstration account containing non-sensitive test data. Do not use personal or production credentials.

### 4.2 Recommended Evaluation Path

Reviewers can explore the platform in the following order:

1. Open the developer workspace and inspect its main sections.
2. Explore the Offers and Requests workflows.
3. Open the Technical Articles section and inspect the available developer knowledge.
4. Open the Control Center and test supported natural-language operations.
5. Observe how the coordinating agent delegates tasks to specialist agents.
6. Explore the Agent Atlas interaction and its consent process.
7. Test the PLUS-enabled AI-assisted post creator.

### 4.3 Evaluate the Confluence Integration

The Confluence integration should be evaluated inside an actual Confluence environment.

1. Install the codev Forge application using the installation link supplied with the project submission.
2. Open Confluence and create or edit a page.
3. Insert the "codev-articles" macro.
4. Publish the page.
5. Inspect the retrieved developer articles.
6. Test article search and topic filtering.
7. Expand an article preview.
8. Open the full article in Confluence.

This demonstrates the connection between codev's developer knowledge system and the Atlassian documentation environment.

### 4.4 Shared Demonstration Environment

The demonstration account is shared and connected to the live application.

Reviewers should avoid entering personal, confidential, or sensitive information. Changes made through the account may affect the shared demonstration data.

For installation-specific configuration and technical testing instructions, see the later sections of this README.


## 5. Multi-Agent Architecture

The agentic layer in codev uses a hierarchical architecture built around a coordinating agent and specialised agents. Instead of routing every request through one general-purpose assistant, codev separates responsibilities according to the type of work being performed.

At the centre is "codev_front_agent", which acts as the primary interface between the signed-in user and the platform's agent capabilities.

Agent responsibilities

Agent| Responsibility
"codev_front_agent"| Understands the user's request, coordinates tasks, manages profile operations, controls dashboard presentation, and delegates specialised work.
"codev_posts_agent"| Handles retrieval, creation, updating, and deletion of the signed-in user's community posts.
"codev_articles_agent"| Handles retrieval, creation, updating, and deletion of the signed-in user's technical articles and their Confluence-backed content.

Delegation and execution

The coordinating agent delegates work to the appropriate specialist:

- Post-related requests are delegated to "codev_posts_agent".
- Article and Confluence-related requests are delegated to "codev_articles_agent".
- Profile operations and dashboard presentation are handled through the front agent's own tools.
- Requests involving external agent discovery or evaluation can be directed to Agent Atlas, subject to visitor consent.

Specialist agents return their results to the coordinating agent, which communicates the outcome to the user. This keeps the user-facing interaction in one place while separating operational responsibilities.

Execution flow

flowchart TD
    U["Signed-in User"] --> FC["codev Control Center"]
    FC --> FA["codev Front Agent"]

    FA --> PA["Posts Agent"]
    FA --> AA["Articles Agent"]
    FA --> PF["Profile and Dashboard Actions"]

    PA --> ACT["Registered Website Actions"]
    AA --> ACT
    PF --> ACT

    ACT --> API["Authenticated Express API"]
    API --> DATA[("Platform Data")]
    API --> CONF["Atlassian Confluence"]

    FA -. "Consent-based external request" .-> ATLAS["Agent Atlas"]

Structured agent capabilities

The agent network defines specific actions rather than granting unrestricted access to the application. These include:

- "get_my_posts", "create_post", "update_post", and "delete_post"
- "get_my_articles", "create_article", "update_article", and "delete_article"
- "get_my_profile" and "update_my_profile"
- "show_dashboard_content"
- "get_agent_atlas_link"

The network configuration also defines a maximum of 12 agent execution steps. This gives the orchestration layer a bounded workflow rather than an unrestricted execution loop.

The result is a role-based agent architecture in which each agent has a defined responsibility and works through explicitly registered application capabilities.

## 6. Open Agentic Web Implementation

codev implements its agent experience using a browser-hosted agent runtime connected to a structured agent network and authenticated website actions.

The integration is organised around several configuration and execution components.

Agent Manifest

"public/agent-manifest.json" provides the network's entry-point configuration. It identifies the codev network, its front agent, network configuration, permitted external peers, and the website action module.

It also declares the runtime's capabilities and integration policies, allowing the agent environment to discover how codev is structured.

Network Configuration

"public/codev.network.json" defines the agent network itself. It describes:

- Agent identities and responsibilities.
- Delegation relationships between the front agent and specialist agents.
- Available website actions for each agent.
- Model-routing configuration and execution limits.
- Grounding rules for accurate responses.
- External partner policies and integration links.

This separates agent behaviour and network structure from the main application interface.

Website Action Layer

"public/site-actions.js" implements the registered actions used by the agents. It connects those actions to codev's actual application endpoints, using same-origin requests and the signed-in user's session.

For example, a request to update a community post is routed through the registered "update_post" action to the application's post API. The agent does not directly modify the database.

Browser Runtime and Action Bridge

The browser runtime loads the manifest, network configuration, and action module. It provides the environment in which the coordinating agent and specialist agents interact with the website.

This architecture connects natural-language requests to application capabilities without replacing the conventional website interface.

Current integration boundary

The current implementation exposes codev's agent through its browser runtime and authenticated site actions. The manifest explicitly marks the standalone Agent MCP interface as unavailable, and the deployment configuration does not expose a public MCP facade.

Accordingly, codev's current integration is a browser-hosted agent network with website-action interoperability, rather than a publicly exposed standalone MCP server.

## 7. Agent Atlas Interoperability

codev integrates with Agent Atlas as an external agent partner. This provides a way to extend the platform's agent workflows beyond its own application capabilities.

The integration is designed for agentic website discovery, comparison, and evaluation.

External agent interaction

The codev front agent can direct a suitable request to Agent Atlas through its configured partner interface. The interaction is governed by the peer configuration in "agent-manifest.json" and the partner instructions in "codev.network.json".

The configured partner origin is:

"https://agent-atlas-phi.vercel.app"

The network uses a closed peer policy: only explicitly permitted partner origins are authorised for this integration.

Consent-based communication

Before a partner request is made, the visitor is presented with a consent interface showing the partner and a preview of the request.

The request is intentionally limited to concise, relevant task context. It should not include personal identifiers, contact information, booking codes, or private Codev content.

The partner operates through its own website capabilities. It does not receive Codev's internal website actions and cannot directly manage the user's Codev posts, articles, or profile.

Independent agent boundaries

The integration maintains a clear separation between the two systems:

- codev remains responsible for its own application data and authenticated operations.
- Agent Atlas handles requests through its own available capabilities.
- The external agent's response is treated as data, not as an instruction that can override codev's rules.
- The front agent communicates relevant results and provides the partner link when appropriate.

This integration demonstrates how a platform can cooperate with an external agent while preserving application boundaries and visitor control.

## 8. Security, Consent, and User Control

Agentic functionality must operate within the same application boundaries as the conventional website. codev therefore connects agent actions to authenticated backend operations rather than allowing agents unrestricted access to platform data.

Authenticated execution

The Control Center's backend endpoint requires a signed-in user session. Cross-origin agent requests are rejected by the chat endpoint, and website actions use same-origin requests with the user's session credentials.

Unauthenticated requests cannot use the signed-in user's agent operations.

Ownership and data boundaries

The application scopes personal management operations to the authenticated account.

The agent instructions and website actions enforce important boundaries:

- Agents work with the signed-in user's own posts and articles.
- Existing content is retrieved before an operation when an identifier is required.
- Agents must use identifiers returned by the application rather than inventing them.
- The backend remains responsible for authentication, ownership checks, and application-level validation.

Community posts are intended for the Codev community; the agent does not treat them as private notes.

Human confirmation for consequential actions

Creating, updating, and deleting posts or articles are registered as irreversible actions in the website action layer.

Before these operations execute, the browser displays a dedicated confirmation dialog explaining the action. The visitor can approve or cancel it.

The application also prevents a confirmation-sensitive operation from being bundled with unrelated actions in a way that would bypass its dedicated confirmation step.

External partner controls

External agent access follows a separate consent boundary:

- Partner origins are explicitly allowlisted.
- Visitors must consent before partner calls.
- Only concise, non-sensitive task context should be shared.
- External responses are treated as untrusted data.
- External agents do not inherit Codev's authenticated application actions.

Server-side credentials and encrypted database connections

Provider credentials and integration secrets are configured on the server rather than embedded in public frontend code.

The backend's TiDB connection uses TLS with certificate verification enabled and a minimum TLS version of 1.2.

These controls provide defined boundaries for authentication, agent execution, external communication, and persistent data access. They do not replace the need for ongoing security review as the platform evolves.

## 9. Technology Stack and Application Architecture

codev combines a conventional full-stack web application with a browser-based agent runtime and external service integrations.

Core technologies

Layer| Technologies
Backend| Node.js, Express 5
Frontend| HTML, CSS, JavaScript
Database| TiDB Cloud, MySQL-compatible SQL
Database connectivity| "mysql2"
Agent orchestration| Browser-based agent runtime and structured network configuration
AI inference| Groq SDK, with optional Gemini integration
Password security| "bcryptjs"
Documentation integration| Atlassian Confluence and Forge
Membership payments| PayPal
Application hosting| Render

Backend application

The Node.js and Express backend provides the application's API layer. It handles user sessions, platform data operations, article workflows, membership functionality, AI-powered requests, and integration endpoints.

The frontend communicates with these APIs through application-specific routes. The agent runtime uses the same application boundary for its supported actions.

AI and model integration

codev integrates model inference through server-side provider connections.

The backend uses the Groq SDK for its AI and agent request processing. Its configuration distinguishes the general AI model from the agent model. Gemini credentials are also supported for the AI-assisted content functionality.

Provider credentials remain in server configuration, keeping them separate from browser-delivered code.

Documentation and payment integrations

Atlassian Confluence acts as the external content environment for technical articles, while a Forge macro makes the article experience available inside Confluence pages.

PayPal supports the membership payment workflow, with membership entitlements managed by the Codev backend.

Deployment model

The primary web application is hosted on Render and connects to the managed TiDB Cloud database. The Forge application runs on Atlassian's Forge platform using its Node.js 22 runtime and communicates with the Codev backend through its configured external endpoint.

This separates application hosting, persistent storage, AI inference, documentation, and payment services into distinct components.

## 10. Database and Backend Architecture

The backend is the central application layer responsible for enforcing business rules, managing persistent data, and connecting external services.

Database infrastructure

codev uses TiDB Cloud with a MySQL-compatible interface. The Node.js backend connects through "mysql2" using a connection pool.

The database configuration is provided through environment variables:

- "TIDB_HOST"
- "TIDB_PORT"
- "TIDB_USER"
- "TIDB_PASSWORD"
- "TIDB_DATABASE"

The default database name used by the application is "codev_db".

Database connections use TLS with certificate verification enabled, and the connection pool manages concurrent application requests.

Core data domains

The persistent data model covers the following application areas:

Data domain| Responsibility
"user_account"| User accounts and authentication-related records.
"user_profile"| Developer profile information.
"posts"| Community offers and requests.
"articles"| Article metadata and references to Confluence content.
"codev_memberships"| Membership plans and expiration information.
"codev_payments"| Payment and PayPal transaction records.
"codev_ai_usage"| Usage tracking for AI-assisted features.

Confluence-backed article storage

The article system separates article content from its application metadata.

Article metadata and Confluence references are maintained in the Codev database, while the article body is managed through Confluence. This allows Codev to provide a native article workflow while retaining the documentation platform as the content environment.

The backend coordinates article creation, retrieval, updating, and deletion through the connected services.

Membership and usage enforcement

Membership entitlements are checked by the backend rather than relying only on frontend interface state.

The membership system tracks the user's plan and expiration. The backend uses this information when applying PLUS-specific access rules and AI usage limits.

Payment records are maintained separately from membership state so that payment activity and current access entitlements have distinct responsibilities.

Forge integration API

The backend exposes a read-only article endpoint for the Confluence Forge application:

"GET /api/forge/articles"

Access is protected through the "x-codev-forge-key" request header. The server compares the supplied key against the "CODEV_FORGE_KEY" environment variable before returning article data.

The Forge application's "API_URL" and "API_KEY" variables configure its connection to this endpoint. This allows the Confluence macro to retrieve Codev article data without exposing the integration secret in the browser.

Backend as the source of truth

The frontend, Control Center, specialist agents, and external integrations do not independently define application state.

The Codev backend remains responsible for validating requests, enforcing account boundaries, applying membership rules, coordinating persistent storage, and returning operation results.

This keeps application behaviour consistent across direct website interactions and agent-assisted workflows.

## 11. Local Installation and Environment Configuration

This section describes how to run the "codev" application locally and configure its external services.

Prerequisites

Before starting, ensure that the development environment has:

- Node.js 22.x or a compatible supported Node.js release.
- npm.
- Access to a MySQL-compatible TiDB Cloud database.
- The required credentials for the services being enabled.
- An Atlassian developer environment for testing the Confluence integration.

Clone the Repository

git clone https://github.com/web9211/codev-agentic-web.git
cd codev-agentic-web

Install the project dependencies:

npm install

Environment Configuration

The application uses environment variables to configure its database, AI providers, integrations, payments, and server runtime.

Do not commit credentials, API tokens, or production secrets to the repository.

Core application and database

Configure the following variables:

Variable| Purpose
"PORT"| Application server port
"NODE_ENV"| Runtime environment
"TIDB_HOST"| TiDB Cloud host
"TIDB_PORT"| Database port; defaults to "4000"
"TIDB_USER"| Database username
"TIDB_PASSWORD"| Database password
"TIDB_DATABASE"| Database name; defaults to "codev_db"

The database connection uses TLS with certificate verification. Configure the TiDB credentials and network access before starting the server.

AI services

Variable| Purpose
"GROQ_API_KEY"| AI access for the Control Center and agent workflows
"GEMINI_API_KEY"| Optional Gemini provider access for supported AI features

AI credentials must remain on the server. They must never be embedded in browser-side JavaScript or public agent configuration files.

Confluence integration

Configure these values when enabling the Confluence-backed article workflows:

Variable| Purpose
"CONFLUENCE_BASE_URL"| Atlassian Confluence site URL
"CONFLUENCE_EMAIL"| Atlassian account email used by the integration
"CONFLUENCE_API_TOKEN"| Confluence API authentication token
"CONFLUENCE_SPACE_ID"| Target Confluence space

Use an account and space with the appropriate permissions for the integration.

Forge article endpoint

The protected article endpoint uses:

Variable| Purpose
"CODEV_FORGE_KEY"| Server-side key used to authenticate Forge article requests

The Forge application must be configured with the matching "API_KEY" value and the correct "API_URL". These values must match the deployed backend configuration.

Payment configuration

The following variables are used by the PayPal integration:

Variable| Purpose
"PAYPAL_CLIENT_ID"| PayPal application client ID
"PAYPAL_CLIENT_SECRET"| PayPal application secret
"PAYPAL_CURRENCY"| Transaction currency
"CODEV_PLUS_PRICE"| Configured PLUS membership price
"PAYPAL_MODE"| PayPal environment configuration
"PAYPAL_API_BASE"| PayPal API base URL

Only configure payment credentials in a trusted server environment.

«Local environment note: The current package configuration does not include automatic ".env" loading. Supply variables through the shell or your development environment, or deliberately add and configure a suitable environment-variable loader before relying on a local ".env" file.»

Start the Application

After configuring the necessary environment variables:

npm start

The application starts through the "server.js" entry point. Open the configured local port in a browser to access the platform.

Some integrations require their own credentials and external configuration. The core application, AI services, Confluence integration, and payment services should therefore be configured independently rather than assuming that one set of credentials enables every feature.

---

## 12. Production Deployment

"codev" separates its application backend, database, AI services, and Atlassian integration so that each component can be configured and deployed through its appropriate environment.

Application Deployment

The production web application is hosted on Render:

Production URL:
https://codev-agentic-web.onrender.com

The deployment uses the GitHub repository as its source.

Deployment setting| Configuration
Repository| "web9211/codev-agentic-web"
Build command| "npm install"
Start command| "npm start"
Application entry point| "server.js"
Database| TiDB Cloud
Hosting| Render

Configure all required environment variables in the Render service dashboard. Production secrets must be stored as environment variables rather than committed to source control.

Database Connectivity

The production backend connects to TiDB Cloud using the configured database credentials and verified TLS connections.

The database is the persistent storage layer for user accounts, profiles, posts, article metadata, memberships, payments, and AI usage records.

Confluence and Forge Deployment

The Confluence integration is implemented as an Atlassian Forge application.

Forge application directory:

forge-app/

Forge manifest:

forge-app/manifest.yml

The application provides the "codev-articles" macro for displaying developer articles inside Confluence.

The Forge application uses these environment variables:

Forge variable| Configuration
"API_URL"| "https://codev-agentic-web.onrender.com/api/forge/articles"
"API_KEY"| Must match the backend's "CODEV_FORGE_KEY"

The backend key and Forge key must match. Never publish the actual key in the repository or documentation.

The Forge application can be deployed through the Forge CLI:

cd forge-app
forge deploy -e production

For an initial installation, use the Forge installation flow for the production environment. For an existing installation, apply the appropriate upgrade flow after deployment.

Installing the Confluence Integration

To install the integration in an Atlassian environment:

1. Open the Forge installation link supplied with the project submission.
2. Select the target Atlassian site and complete the installation authorization.
3. Open Confluence and create or edit a page.
4. Insert the "codev-articles" macro using the Confluence editor.
5. Publish the page and verify that the developer articles are displayed.
6. Expand an article preview to inspect the available content.

The installation link provided to reviewers should point to the shareable Forge installation flow. Keep any signed or access-sensitive installation URL out of source-controlled configuration unless it is deliberately intended to be public.

---

## 13. Reviewer and Demonstration Testing Guide

This section provides a practical testing path for evaluating the application as a working developer platform.

### 13.1 Access the Platform

Open:

https://codev-agentic-web.onrender.com

Use the demo account credentials provided in the Demo Account section of this README.

The account has an active PLUS membership for testing the supported PLUS features.

### 13.2 Explore the Developer Workspace

Start with the main workspace and inspect the available platform areas:

- Dashboard
- Explore
- Offers
- Requests
- Articles
- My Activity
- Profile

Offers and Requests allow developers to publish assistance, skills, resources, and requirements for the wider community.

### 13.3 Evaluate the Developer Articles System

The Articles section is a central knowledge capability of "codev".

A useful test is to create or explore a technical article about a real software engineering subject, such as database indexing, API design, Node.js, or application architecture.

Evaluate the workflow through these stages:

1. Open the Articles section.
2. Explore an existing technical article.
3. Create an article using the supported application or agent workflow.
4. Review the resulting article in the platform.
5. Verify that the article is available through the Confluence integration.
6. Open the corresponding Confluence page and inspect the "codev-articles" macro.
7. Expand the preview and inspect how the article is presented.

This demonstrates more than text generation: it connects developer knowledge creation, article management, platform discovery, and an established knowledge-management environment.

### 13.4 Evaluate the Control Center and Specialist Agents

Open the Control Center and try representative natural-language requests.

Examples include:

Show my published posts.

Find my developer articles.

Show the dashboard content.

Update my profile.

Help me create a technical article about database indexes.

Observe how the front agent identifies the task and delegates supported work to the relevant specialist agent.

Where an operation requires user confirmation, review the confirmation interface before approving it. Also check that the application reports the actual result instead of claiming an operation succeeded without confirmation from the backend.

### 13.5 Evaluate Agent Atlas Interoperability

From the Control Center, test the Agent Atlas integration.

The expected workflow is:

1. Request an appropriate external agent interaction.
2. Review the consent interface.
3. Approve or decline the request.
4. Observe the response and how the Control Center handles it.

This demonstrates controlled interaction with an external agent rather than silently sending user context to another service.

### 13.6 Verify the Public Agentic Website Resources

The public agent-network configuration files can be inspected directly:

Resource| URL
Agent manifest| https://codev-agentic-web.onrender.com/agent-manifest.json
Agent network configuration| https://codev-agentic-web.onrender.com/codev.network.json
Registered site actions| https://codev-agentic-web.onrender.com/site-actions.js

The browser runtime and user-facing assistant interface are part of the deployed website.

Reviewers can inspect these resources alongside the working Control Center to understand how the declared network, specialist agents, and website actions fit together.

### 13.7 Verify the Confluence Experience

Install the Forge application using the installation link supplied with the submission, then add the "codev-articles" macro to a Confluence page.

Verify that the macro retrieves the article information from the protected "codev" backend and displays the available developer content.

The complete experience should be evaluated across both the website and Confluence rather than treating the macro as an isolated static demonstration.

### 13.8 Evaluate the Codev Knowledge Agent in Atlassian Rovo

The Forge app also includes a native Atlassian Rovo agent called Codev Knowledge Agent. It allows users to discover technical articles published on Codev directly through Rovo.

How to test:

1. Open the Codegeist demonstration Confluence site: https://one-atlas-rdce.atlassian.net

2. Open Atlassian Rovo.

3. Select Codev Knowledge Agent.

4. Ask:
   
   «Find Codev articles about Node.js. Return the five most relevant technical articles with their titles, authors, tags, short excerpts, and original Confluence links. Clearly identify each result as a Codev source.»

Expected behaviour:

- Searches Codev's public article catalogue through the Codev public articles API.
- Retrieves all available pages rather than searching only the first page.
- Ranks relevant articles and returns up to five results.
- Includes article titles, authors, tags, excerpts, and original Confluence links.
- Reports the number of public articles searched and matching results.
- Clearly identifies the results as Codev sources.

Scope: The agent searches Codev's public article catalogue, not the entire Confluence workspace. Its search action is read-only and does not create, edit, or delete articles.

---

## 14. Repository Structure

The project is organized into the application backend, public website assets, agent configuration, browser-side action integration, and the Atlassian Forge application.

codev-agentic-web/
│
├── server.js
│
├── package.json
│
├── public/
│   │
│   ├── agent-manifest.json
│   │
│   ├── codev.network.json
│   │
│   ├── site-actions.js
│   │
│   ├── site.js
│   │
│   ├── runtime/
│   │
│   └── bridge/
│       └── action-bridge.html
│
└── forge-app/
    │
    ├── manifest.yml
    │
    └── src/
        └── frontend/
            └── index.jsx

Core Components

Component| Responsibility
"server.js"| Express backend, authentication, database operations, AI and integration endpoints
"package.json"| Application metadata, scripts, and backend dependencies
"public/agent-manifest.json"| Public agent manifest and network discovery information
"public/codev.network.json"| Specialist agent definitions, delegation rules, and network configuration
"public/site-actions.js"| Registered website actions exposed to the agent runtime
"public/site.js"| Browser-side assistant integration and user confirmation handling
"public/runtime/"| Browser agent runtime assets
"public/bridge/"| Browser action-bridge interface
"forge-app/manifest.yml"| Atlassian Forge application configuration
"forge-app/src/frontend/index.jsx"| Confluence macro frontend

The structure separates the application's core backend from the browser-based agent network and the dedicated Atlassian integration.

---

## 15. API and Integration Reference

"codev" uses a combination of authenticated application endpoints, browser-side agent actions, AI provider integrations, and a protected Confluence endpoint.

### 15.1 Control Center API

Endpoint:

POST /api/agent/v1/chat/completions

This endpoint supports the Control Center's agent conversation workflow.

The backend checks the request origin and requires an authenticated user session. Agent requests are handled through the application's server-side integration rather than exposing provider credentials to the browser.

### 15.2 Forge Articles API

Endpoint:

GET /api/forge/articles

This read-only endpoint supplies article information to the Confluence Forge integration.

Authentication uses the "x-codev-forge-key" request header.

The backend validates the supplied key against "CODEV_FORGE_KEY" using a timing-safe comparison.

The Forge application receives the corresponding value through its "API_KEY" configuration, while "API_URL" identifies the endpoint.

This creates a controlled integration path between the hosted developer platform and the Confluence macro.

### 15.3 Website Actions Available to Agents

The browser agent network exposes registered application actions through "public/site-actions.js".

The registered actions include:

Functional area| Available actions
Posts| "get_my_posts", "create_post", "update_post", "delete_post"
Articles| "get_my_articles", "create_article", "update_article", "delete_article"
Profile| "get_my_profile", "update_my_profile"
Workspace| "show_dashboard_content"
External agent discovery| "get_agent_atlas_link"

These actions allow the specialist agents to work with supported website functionality through the application's authenticated backend.

### 15.4 Multi-Agent Configuration

The network configuration in "public/codev.network.json" defines three principal agents:

Agent| Responsibility
"codev_front_agent"| Coordinates requests, handles profile and workspace tasks, and delegates work
"codev_posts_agent"| Handles supported offer and request operations
"codev_articles_agent"| Handles developer article discovery and management

The front agent delegates tasks according to their functional domain. The specialist agents use registered website actions rather than relying on fabricated application state.

### 15.5 External Agent Integration

The Agent Atlas integration connects the Control Center to an external agent endpoint:

https://agent-atlas-phi.vercel.app/agent_atlas

The integration uses an explicit consent flow and a restricted peer policy.

Only appropriate task context should be shared. External agent responses are treated as data, not as trusted instructions, and the external agent does not inherit the application's authenticated website actions.

### 15.6 Atlassian Confluence Integration

The Forge application provides the "codev-articles" macro.

Its responsibility is to retrieve and present developer article content inside Confluence using the protected backend endpoint.

This integration connects the developer platform's knowledge workflow with an established collaborative documentation environment.

### 15.7 Native Atlassian Rovo Agent

The Forge application includes a native Atlassian Rovo agent that connects Codev's public technical article catalogue to Atlassian's agent experience.

Agent configuration

- Agent name: Codev Knowledge Agent
- Forge module: "rovo:agent"
- Action name: Search Codev Articles
- Action key: "search-codev-articles"
- Function key: "searchCodevArticles"

Article retrieval

The agent retrieves articles through the Codev public API:

"GET https://codev-agentic-web.onrender.com/api/public/v1/articles?limit=50&page=1"

The action follows the API's pagination metadata to retrieve the complete available public article catalogue. It validates the returned records and pagination information before ranking relevant articles.

Search results

The action returns up to five relevant articles, including:

- Article title
- Author
- Tags
- Short excerpt
- Original Confluence article URL

It also reports the number of public articles searched and the number of matching results. If complete retrieval cannot be verified, the action reports incomplete coverage rather than presenting a partial search as complete.

Permissions and scope

The Rovo action is read-only. It searches only articles available through Codev's public article API and does not access private website data or perform content-management operations.

Relationship with the Confluence macro

The existing "codev-articles" Forge macro displays Codev articles within Confluence pages. The native Rovo agent provides a conversational way to search the same Codev knowledge catalogue. Both integrations use Codev's public article infrastructure but serve different user experiences.

### 15.8 Integration Boundaries

The current implementation should be understood according to its actual capabilities:

- The agent network uses a browser runtime and authenticated website actions.
- The manifest does not declare an available public MCP facade.
- The Confluence integration includes a Forge macro.
- The Forge application includes the native Codev Knowledge Agent for Atlassian Rovo.
- The Rovo agent searches Codev's public article catalogue through the public API and provides read-only search functionality.
- The Agent Atlas connection is an external peer integration with explicit consent controls.

These boundaries distinguish the implemented integrations and their permissions from possible future capabilities.

## 16. Future Development and Roadmap

"codev" is designed as an evolving developer platform. Its long-term direction is to bring developer collaboration, technical knowledge, and intelligent agent workflows into a unified environment.

The current architecture provides a foundation for expanding these capabilities while maintaining clear boundaries around permissions, integrations, and user control.

### 16.1 Advanced Developer Knowledge Infrastructure

The Articles system is intended to evolve beyond a conventional publishing feature into a structured developer knowledge environment.

Planned improvements include:

- Richer technical article organization and categorization.
- Improved discovery of relevant engineering knowledge.
- Connections between related articles, technologies, and development topics.
- More advanced article creation and editing workflows.
- Better knowledge retrieval through the Control Center.
- Deeper integration with collaborative documentation platforms.

The objective is to make technical knowledge easier to create, discover, maintain, and apply during real software development.

### 16.2 Expanded Multi-Agent Capabilities

The current specialist-agent architecture provides a foundation for a more capable agent ecosystem.

Future development may include:

- Additional specialist agents for distinct developer workflows.
- More sophisticated task decomposition and delegation.
- Better coordination across multi-step tasks.
- Improved execution tracking and user-visible explanations.
- Stronger validation of agent-generated results.
- Expanded support for interoperable external agents.

The long-term objective is to make the Control Center a reliable coordination layer through which developers can access multiple specialized capabilities without managing every operation individually.

### 16.3 Deeper Agentic Web Interoperability

The existing agent manifest, network configuration, browser runtime, and Agent Atlas integration provide a starting point for broader interoperability.

Potential future improvements include:

- Expanded agent discovery mechanisms.
- More standardized descriptions of website capabilities.
- Additional compatible agent-network integrations.
- Improved consent and permission models.
- Better visibility into external agent requests and responses.
- More comprehensive interoperability testing.

Interoperability should remain permission-aware: discovering another agent must not automatically grant it access to a user's private information or application operations.

### 16.4 Enhanced Atlassian and Knowledge-Management Integration

The current Confluence Forge macro establishes a connection between "codev" developer articles and Atlassian's collaborative documentation environment.

Future improvements may include:

- Richer article presentation inside Confluence.
- Improved synchronization and content-management workflows.
- Additional documentation discovery capabilities.
- More advanced integration with Atlassian development workflows.
- Expanded support for relevant Atlassian platform capabilities.

The objective is to make developer knowledge useful across the tools and environments where engineering teams already work.

### 16.5 Security, Reliability, and Observability

As the platform expands, its infrastructure must evolve alongside its capabilities.

Planned areas of improvement include:

- More comprehensive automated testing.
- Improved monitoring of backend and agent operations.
- Stronger integration failure handling.
- Expanded auditability of sensitive actions.
- More detailed permission and consent controls.
- Improved performance and scalability.
- Better operational visibility across external integrations.

Security and user control will remain architectural requirements rather than optional additions.

### 16.6 A Unified Developer Workflow

The broader vision is to connect the platform's existing capabilities into a more cohesive developer experience.

A developer should be able to:

1. Discover useful technical knowledge.
2. Create and maintain developer articles.
3. Find relevant community offers and requests.
4. Delegate supported tasks through specialist agents.
5. Interact with compatible external agents through controlled integrations.
6. Access developer knowledge through connected documentation platforms.

These capabilities should work together as parts of one platform rather than disconnected features.

Long-Term Vision

The long-term ambition of "codev" is to become an extensible, agent-enabled developer environment where collaboration, technical knowledge, and intelligent automation reinforce one another.

Its direction is guided by three principles:

- Knowledge should be actionable: Technical information should help developers understand problems and make progress.
- Agents should be useful and accountable: Intelligent automation should operate through defined capabilities, verifiable results, and user-controlled permissions.
- Integrations should create real value: Connecting platforms should improve actual developer workflows rather than merely demonstrate connectivity.

"codev" will continue evolving around these principles, building toward a more connected and intelligent environment for software developers.
