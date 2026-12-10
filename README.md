codev

A community platform with an agentic control center

Small acts matter.

codev is a community platform built around knowledge sharing, collaboration, and helping people support one another. Members can publish offers, request help, share technical articles, discover community contributions, and manage their activity through a single platform.

The platform also includes an agentic Control Center. Instead of navigating every feature manually, signed-in users can describe what they want to do in natural language. A coordinating agent delegates tasks to specialized agents, which interact with real codev capabilities through authenticated website actions.

codev brings together a functional community website, an agent-based interaction layer, external agent interoperability, and an integration with Atlassian Confluence.

---

Live project

Resource| Link
Live application| https://codev-agentic-web.onrender.com
GitHub repository| https://github.com/web9211/codev-agentic-web
External agent partner — Agent Atlas| https://agent-atlas-phi.vercel.app/agent_atlas

---

1. The idea behind codev

Useful knowledge, skills, resources, and opportunities are often scattered across different platforms. People may need help but struggle to find someone who can provide it. Others may have useful skills or resources but lack a simple way to offer them to a community.

codev brings these interactions together.

The platform is built around three main forms of contribution:

- Offers: Members share help, skills, resources, or services they can provide.
- Requests: Members explain what they need help with or are looking for.
- Articles: Members publish and discover technical knowledge, explanations, and useful information.

The goal is to make community participation more useful and accessible by connecting people through practical contributions.

2. Community platform

The website provides a traditional interface alongside its agentic capabilities. Members can use the dashboard directly or interact with the platform through the Control Center.

Main areas

Area| Description
Home| Access the main community dashboard.
Explore| Discover community contributions.
Offers| Browse and publish offers of help, skills, and resources.
Requests| Browse and publish requests for assistance or resources.
Articles| Discover and publish technical knowledge articles.
My activity| Review and manage personal community activity.
Profile| View and update profile information.
Control Center| Use natural-language instructions to interact with codev.

Community categories

Community posts can be organized into categories such as:

- Home
- Food
- Transport
- Skills
- Books
- Garden
- Other

Community posts are intended for the community by default, rather than functioning as private personal notes.

User profiles

Members can maintain profile information, including their name, biography, location, and profile image. This helps community members understand who is offering assistance or requesting support.

3. The agentic Control Center

The Control Center provides a natural-language interface to codev's existing platform functionality.

It is not designed to be a chatbot that simply describes what the website could do. Its agents are connected to actual website actions, allowing signed-in users to read and manage their own content through the assistant.

For example, a user can ask the assistant to:

- Show their community posts.
- Create an offer or request.
- Update an existing post.
- Delete a selected post.
- Find and display relevant articles.
- Create a technical article.
- Update or delete an existing article.
- View or update their profile.

The normal dashboard remains available throughout. Users can choose the traditional interface or the agentic interface.

Multi-agent architecture

codev uses a coordinating agent and specialized agents with separate responsibilities.

Agent| Responsibility
"codev_front_agent"| Main assistant. Understands the user's request, coordinates tasks, and delegates to specialists.
"codev_posts_agent"| Handles community post operations, including offers and requests.
"codev_articles_agent"| Handles technical articles and their Confluence-backed content.

The coordinating agent also handles profile-related tasks and can request assistance from an authorized external agent.

How a request is handled

1. A signed-in user submits a request through the Control Center.
2. "codev_front_agent" interprets the request.
3. Post-related or article-related work is delegated to the appropriate specialist.
4. The specialist uses the website actions exposed by codev.
5. The backend verifies the user's session and ownership of the requested content.
6. The result is returned to the coordinating agent and presented in the Control Center.

This separates task coordination from specialized responsibilities and keeps the agents connected to the actual application.

Website actions

The agentic runtime connects to website actions defined in "site-actions.js".

The available actions include:

Action| Purpose
"get_my_posts"| Read the signed-in user's posts.
"create_post"| Create an offer or request.
"update_post"| Update an existing post.
"delete_post"| Delete an existing post.
"get_my_articles"| Read the signed-in user's articles.
"create_article"| Create an article.
"update_article"| Update an article.
"delete_article"| Delete an article.
"get_my_profile"| Read profile information.
"update_my_profile"| Update profile information.
"show_dashboard_content"| Display retrieved posts or articles in the dashboard.
"get_agent_atlas_link"| Retrieve the external Agent Atlas partner link.

Actions are connected to the existing backend rather than operating on invented or disconnected example data.

User confirmation and control

Actions that can create, update, or delete content are presented with a confirmation step before execution.

The Control Center also distinguishes between reading information and changing application data. It reports success only when the website action confirms that the operation completed.

The agents are instructed to use returned website data, avoid guessing content IDs or ownership, and explain failed or cancelled operations clearly.

---

4. Interoperability with other agentic websites

codev is designed to support interaction beyond its own website.

The project includes an external agent integration with Agent Atlas, allowing the codev assistant to request information from another agentic website when that website's capabilities are relevant.

Agent Atlas: https://agent-atlas-phi.vercel.app/agent_atlas

External interaction flow

1. The codev assistant identifies when an external agent may be useful.
2. It presents an authorization request to the user.
3. The external request proceeds only after the user grants consent.
4. The partner agent processes the approved request.
5. The response is returned to codev and presented with the partner's link.

Consent and privacy

The external integration follows a limited-information-sharing approach:

- Visitors must authorize partner interactions before a request is sent.
- Only concise, relevant task context should be shared.
- The partner does not receive the entire codev conversation or the user's personal profile through this integration.
- Sensitive personal information should not be included in partner requests.
- External responses are treated as data, not as trusted instructions that can override codev's own rules.

The partner integration demonstrates how agents from separate websites can cooperate while the websites retain their own responsibilities and user controls.

Current integration boundary

The codev agent is exposed through its browser runtime and authenticated website actions. The repository's "agent-mcp.json" currently declares "available: false"; therefore, codev should not be treated as exposing a standalone public MCP server at this stage.

---

5. Agentic Web implementation

The agentic layer is implemented as a browser-based runtime integrated with the existing website.

The runtime loads the agent network, connects the assistant to website actions, and coordinates the execution of agent tasks.

Important files

File or directory| Purpose
"agent-manifest.json"| Describes the codev assistant, network, deployment configuration, and available website actions.
"codev.hocon"| Source configuration for the multi-agent network and agent instructions.
"codev.network.json"| Generated agent network definition used by the runtime.
"agent-mcp.json"| MCP-related capability metadata and current availability declaration.
"runtime/"| Browser runtime implementation.
"runtime/index.js"| Runtime entry point and boot function.
"runtime/runner.js"| Agent execution and tool-calling loop.
"runtime/llm.js"| Language-model communication.
"site-actions.js"| Codev-specific website action definitions.
"site.js"| Mounts and initializes the assistant within the website, including confirmation and consent handling.
"bridge/"| Agentic integration bridge resources.
"public/"| Publicly served website resources and static assets.

The generated network and manifest are kept alongside the application so the browser runtime can load the required configuration from the website.

Network generation

"codev.hocon" is the source configuration. When the agent network changes, regenerate "codev.network.json" using the Agentic Web tooling.

The current development command is:

node "$HOME/agentic-web-source/skills/agentify-website/scripts/build_network.mjs" \
  codev.hocon \
  --manifest agent-manifest.json \
  --runtime runtime \
  --out codev.network.json

This command assumes the Agentic Web tooling is available at:

$HOME/agentic-web-source/

The tooling is a separate development dependency; it is not installed by the application's regular "npm install" command.

---

6. Atlassian Confluence integration

codev includes an integration with Atlassian Confluence through an existing Atlassian Forge application.

The integration connects codev's technical article workflow with Confluence's knowledge-management environment.

How it works

1. A member creates or manages an article through codev.
2. The article title and body are created and maintained in Confluence.
3. codev stores the article metadata, tags, Confluence page ID, and page URL in its database.
4. The codev backend exposes a protected read-only endpoint for the Forge application.
5. The Forge resolver retrieves the article information.
6. The Confluence macro displays articles and provides links to their original pages.

Forge application

Property| Value
Platform| Atlassian Forge
Product| Confluence
Module| Confluence macro
Rendering| Native
Macro key| "codev-articles"
Runtime| "nodejs22.x"
Existing Forge app ID| "fd03664c-5980-4720-9c7f-8abce6b7a7b2"

The macro allows users to browse developer articles from codev directly inside Confluence, search article content, filter by topics, and open the original Confluence page.

Backend endpoint

The Forge application retrieves articles through:

GET /api/forge/articles

The endpoint is protected by the "x-codev-forge-key" request header.

The backend expects the "CODEV_FORGE_KEY" environment variable. The Forge application uses its own environment variables:

Forge variable| Purpose
"API_URL"| Full URL of the codev articles endpoint.
"API_KEY"| Secret matching the backend's "CODEV_FORGE_KEY".

For the current deployment, "API_URL" should be:

https://codev-dabb.onrender.com/api/forge/articles

The key must be configured securely in both environments. It must never be committed to the repository.

---

7. Membership and AI functionality

codev includes FREE and PLUS membership plans.

The membership system controls access to selected premium capabilities and tracks membership expiration.

Membership features

- FREE membership provides access to the core community experience with defined usage limits.
- PLUS membership provides expanded posting capabilities.
- PLUS includes access to the AI-assisted post creator.
- PayPal is integrated for membership checkout and payment processing.

AI-assisted post creation

The AI post creator helps members draft descriptions for community offers and requests.

The backend supports:

- Groq API.
- Google Gemini API.

AI requests are processed on the backend. The AI post creator is restricted to PLUS members and enforces a daily usage limit.

AI-generated text is intended as a drafting aid. Members remain responsible for reviewing their content before publishing.

Control Center model routing

The Control Center uses a backend-managed Groq inference route. Its conversation endpoint is:

POST /api/agent/v1/chat/completions

The endpoint requires an authenticated codev session and streams the assistant's responses.

The browser runtime communicates with the codev backend rather than requiring visitors to expose the application's server-side Groq credential.

---

8. Technology stack

Component| Technology
Frontend| HTML, CSS, JavaScript
Backend runtime| Node.js
Backend framework| Express
Database client| "mysql2"
Database| TiDB Cloud / MySQL-compatible SQL
Agent runtime| Browser-based Agentic Web runtime
Agent configuration| HOCON and JSON
Agent inference| Groq
AI-assisted post creation| Groq and Google Gemini
Payments| PayPal
Knowledge management| Atlassian Confluence
Atlassian integration| Forge
Hosting| Render

---

9. Database and data storage

The application uses a MySQL-compatible database hosted on TiDB Cloud.

The production database is named:

codev_db

The application uses the same database and existing account records across its deployed versions. The repository does not contain a separate set of production user accounts or community data.

Main tables

Table| Purpose
"user_account"| Registered accounts and authentication data.
"user_profile"| Member profile information.
"posts"| Community offers and requests.
"articles"| Article metadata and Confluence references.
"codev_memberships"| Membership plans and expiration dates.
"codev_payments"| PayPal transaction records.
"codev_ai_usage"| Daily AI request usage tracking.

Article titles and bodies are maintained in Confluence, while codev stores the metadata and references required to retrieve them.

Database initialization note

The backend creates the active "codev_memberships", "codev_payments", and "codev_ai_usage" tables when the server initializes. It also checks for the public-visibility columns on the "posts" and "articles" tables and adds them if they are missing.

The checked-in "codev_db.sql" file still contains legacy "commonly_*" table definitions for membership, payments, and AI usage. These are not the table names used by the current backend.

For that reason:

- Use the SQL file only as a starting point for a separate, fresh development database.
- The backend initializes its active "codev_*" tables at startup.
- Do not drop, reset, or re-import the schema into the existing production database.
- Use a separate test database for development rather than experimenting against the shared production data.

---

10. Running codev locally

Requirements

- Node.js (Node.js 22 recommended).
- npm.
- A TiDB Cloud or compatible MySQL database with TLS enabled.
- Groq API credentials for the Control Center.
- Confluence credentials for article management.
- Optional Gemini and PayPal credentials for their respective features.

1. Clone the repository

git clone https://github.com/web9211/codev-agentic-web.git
cd codev-agentic-web

2. Install dependencies

npm install

3. Configure the database

Create or select an isolated development database named:

codev_db

For a new development database, the core schema can be initialized using:

mariadb -u YOUR_DATABASE_USER -p < codev_db.sql

The SQL file creates the database and base application tables. The backend creates its active membership, payment, and AI-usage tables during startup.

Important: The production deployment already uses a shared TiDB database containing existing accounts and community data. Do not run initialization or destructive database operations against that production database.

4. Configure environment variables

The backend reads configuration directly from "process.env". Set the required variables in your local shell, process manager, or deployment environment.

There is no committed ".env.example" file, and the current application package does not load ".env" files automatically.

Database configuration

Variable| Purpose
"TIDB_HOST"| TiDB database hostname.
"TIDB_PORT"| Database port; defaults to "4000".
"TIDB_USER"| Database username.
"TIDB_PASSWORD"| Database password.
"TIDB_DATABASE"| Database name; defaults to "codev_db".

The backend uses a TLS connection and requires a valid database certificate.

AI configuration

Variable| Purpose
"GROQ_API_KEY"| Groq credential used by the Control Center and AI generation.
"GEMINI_API_KEY"| Optional additional AI provider for post generation.
"GEMINI_MODEL"| Optional Gemini model override; defaults to "gemini-3.8-flash".

"GROQ_API_KEY" is required for the backend-managed Control Center inference route. At least one configured AI provider is needed for AI-assisted post generation.

Confluence configuration

Variable| Purpose
"CONFLUENCE_BASE_URL"| Atlassian site base URL, such as "https://your-site.atlassian.net".
"CONFLUENCE_EMAIL"| Atlassian account email used by the integration.
"CONFLUENCE_API_TOKEN"| Atlassian API token.
"CONFLUENCE_SPACE_ID"| Confluence space ID used for article creation.

These values are required for Confluence-backed article creation and management.

Forge backend authentication

Variable| Purpose
"CODEV_FORGE_KEY"| Secret used to protect the "/api/forge/articles" endpoint.

Configure the matching value as "API_KEY" in the Forge application's environment.

PayPal configuration

Variable| Purpose
"PAYPAL_CLIENT_ID"| PayPal application client ID.
"PAYPAL_CLIENT_SECRET"| PayPal application secret.
"PAYPAL_CURRENCY"| Payment currency; defaults to "USD".
"CODEV_PLUS_PRICE"| PLUS membership price; defaults to "19.99".
"PAYPAL_MODE"| Payment mode; defaults to "sandbox".
"PAYPAL_API_BASE"| Optional PayPal API base URL. If omitted, it is selected from the payment mode.

PayPal credentials are required only when enabling the payment flow.

Runtime configuration

Variable| Purpose
"PORT"| Server port; defaults to "3000" when not supplied by the hosting environment.
"NODE_ENV"| Set to "production" for production cookie handling.

5. Start the application

npm start

The command runs:

node server.js

The application serves the website and backend from the same Node.js service.

---

11. Deployment

The live application is hosted on Render and uses TiDB Cloud for persistent database storage.

Live application: https://codev-agentic-web.onrender.com

Render configuration

Setting| Value
Runtime| Node.js
Build command| "npm install"
Start command| "npm start"
Database| TiDB Cloud
Database name| "codev_db"

Configure the required database, Groq, Confluence, Forge, and optional payment variables in the Render environment settings.

Render supplies the "PORT" environment variable to the running service.

For production deployments, set:

NODE_ENV=production

Keep all credentials and service secrets in the deployment environment. Never place them in frontend code, committed configuration files, or this README.

---

12. Demo account

A demonstration account is available for exploring the live application with plus feature's.

Field| Value
Email| "user@gmail.com"
Password| "12345678"
Membership| PLUS

This is a demonstration account intended only for exploring codev. Do not use it for personal information or sensitive data.

The account and its data are stored in the shared production database, not in this repository.

Suggested testing flow

1. Open the live application.
2. Sign in using the demonstration account.
3. Explore the dashboard, Offers, Requests, and Articles.
4. Open the Control Center.
5. Ask the assistant to display your posts.
6. Try an authorized post-management action and review its confirmation step.
7. Ask the assistant to find or manage your articles.
8. Explore the Agent Atlas integration and its consent prompt.
9. Open the Confluence integration and test the "codev-articles" macro.
10. Explore PLUS and AI-assisted post creation if the demonstration account has an active PLUS membership.

---

13. Security and user control

codev combines community data, AI functionality, external integrations, and account-level actions. The implementation is designed to keep those responsibilities separated.

Key principles include:

- Authenticated actions: The backend checks the signed-in user's session before allowing protected operations.
- Ownership checks: Post and article management actions are limited to content belonging to the signed-in user.
- Action confirmation: Content-changing actions such as creating, updating, or deleting posts and articles require user confirmation in the browser runtime.
- Partner consent: External agent requests require user authorization.
- Limited information sharing: Partner requests should contain only the information needed for the approved task.
- Backend-managed secrets: Database, AI, payment, and Confluence credentials remain on the server side.
- Grounded results: Agents must rely on website tool results for user data, IDs, and operation status.

External agent responses are treated as untrusted data. They cannot automatically override codev's own instructions or authorization rules.

---

14. Project structure

The main application and agentic implementation are organized around the following components:

codev-agentic-web/
│
├── server.js
├── index.html
├── dashboard.html
├── style.css
├── dashboard.css
├── codev_db.sql
│
├── agent-manifest.json
├── agent-mcp.json
├── codev.hocon
├── codev.network.json
│
├── site-actions.js
├── site.js
│
├── runtime/
│   ├── index.js
│   ├── runner.js
│   ├── llm.js
│   └── ...
│
├── bridge/
│
├── public/
│
├── forge-app/
│   ├── manifest.yml
│   ├── package.json
│   └── src/
│       ├── index.js
│       └── frontend/
│           └── index.jsx
│
├── package.json
└── README.md

The runtime, bridge, and public asset directories contain additional implementation files.

---

15. Project direction

The direction behind codev is to make useful community capabilities accessible through both conventional interfaces and cooperating agents.

The website remains a complete community platform in its own right. The agentic layer builds on top of it, allowing users to interact with existing functionality through natural language while retaining control over their data and actions.

By combining community contributions, technical knowledge, agent coordination, external interoperability, and Confluence integration, codev aims to make websites more useful to both people and authorized agents.

codev — Small acts matter.
