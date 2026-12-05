# codev
### A Community Platform Evolving into the Agentic Web

**codev** is a developer community platform built around knowledge sharing, collaboration, and helping people support one another. It brings together community posts, offers, requests, and articles in one place.

As the platform evolved, we introduced an agentic control center that allows people to interact with the platform through natural language. Instead of navigating every feature manually, users can describe what they want to accomplish and let specialized agents coordinate the work.

codev combines a usable community website with an interoperable agentic system. It is designed to be more than a chatbot: the agents are connected to the capabilities of the actual platform and can communicate with other agentic websites when the user authorizes that interaction.

---

## 1. The idea behind codev

Online communities contain useful knowledge, skills, services, and opportunities, but those resources are often scattered across different sections and interactions.

Someone looking for help may need to search through posts. Someone offering a service may need to publish a separate listing. Someone looking for knowledge may need to navigate articles or external resources.

codev brings these activities together.

The platform is built around a simple idea:

**People should be able to share what they know, offer what they can do, and ask for what they need.**

The community is organized around three main forms of contribution:

- **Offers:** Things that members can provide to the community.
- **Requests:** Things that members need help with.
- **Articles:** Knowledge, explanations, and information that members can share.

The platform also provides a dashboard, exploration and discovery, user profiles, and activity management.

## 2. From a community platform to an agentic website

The agentic capabilities are an evolution of the existing codev platform.

We wanted to make the platform easier to interact with, particularly when a user needs to perform an activity involving multiple capabilities.

A conventional chatbot can answer questions, but an agentic website should be able to do more than generate text. Its agents should understand available capabilities, coordinate tasks, interact with services, and return useful results.

That is the direction behind codev.

The agentic control center provides a natural-language interaction layer over the existing community platform. The ordinary website remains available, so users can use either the traditional interface or the agentic interface.

Our goal is to make community interactions more accessible while preserving user choice, transparency, and control.

## 3. The community platform

The website provides the following major areas.

### Home and dashboard

The dashboard gives members access to the main areas of the community.

### Explore

Members can discover community contributions and browse available information.

### Offers

Members can publish offers describing the help, resources, or services they can provide.

### Requests

Members can publish requests explaining what they need from other community members.

### Articles

Articles provide a place for sharing knowledge and useful information.

### My activity and profile

Members can manage their own activity and view their profile information.

### Categories

Community contributions use categories such as:

- Home
- Food
- Transport
- Skills
- Books
- Garden
- Other

Community posts are intended for the community by default. They are not private personal notes.

The purpose of these features is to connect people through useful contributions rather than simply provide another social feed.

---

## 4. The agentic control center

The agentic control center introduces natural-language interaction to codev.

A user can describe a task in ordinary language. The system interprets the request and coordinates the relevant agents and capabilities.

The architecture uses a coordinating agent and specialized agents rather than relying on one general-purpose chatbot to handle everything.

### Agent architecture

**codev_front_agent**

The front agent is the main coordination point. It receives the user's request, interprets the task, and determines which specialized capabilities are relevant.

**codev_posts_agent**

The posts specialist handles community post-related capabilities, including offers and requests.

**codev_articles_agent**

The articles specialist handles article-related capabilities and information.

The specialists are connected through the codev agent network.

### How the agents work together

The general interaction flow is:

1. A user submits a natural-language request through the codev interface.
2. The front agent interprets the request.
3. The front agent coordinates with the relevant specialist.
4. The specialist works with the available platform capabilities.
5. The result is returned through the agentic interface.

This approach separates coordination from specialized responsibilities.

It also makes the system easier to extend as new capabilities and agents are introduced.

### Why use multiple agents?

Different tasks require different capabilities and context.

A community-post task and an article-related task do not necessarily need the same specialized logic.

Separating these responsibilities allows the coordinating agent to focus on understanding and delegating requests while specialist agents focus on their respective areas.

The objective is not to add agents merely for complexity. The architecture exists to make the platform's capabilities modular and easier to extend.

---

## 5. Interoperability with other agentic websites

An important part of the project is the ability to communicate beyond the codev website.

A useful agentic web should not be limited to agents operating inside a single application. Different websites should be able to expose capabilities that other agents can discover and use.

codev includes an external integration with **Agent Atlas**.

Agent Atlas:
- Website: https://agent-atlas-phi.vercel.app/agent_atlas
- MCP endpoint: https://agent-atlas-phi.vercel.app/api/mcp

### External interaction flow

When a user request requires an external capability:

1. The codev agent determines whether the external agent may be useful.
2. The user receives a consent prompt before the partner interaction.
3. The external request is made only after the user authorizes it.
4. The partner's response is returned to the codev agent.
5. codev presents the result and the relevant external website link.

The integration is designed with privacy and user control in mind.

The partner does not receive the entire codev conversation or the user's personal profile information through this integration. The interaction is limited to the approved request.

External responses are treated as information from another service, not as trusted instructions to override codev's own rules.

This integration demonstrates how a website's agent can work with another website's agent instead of operating as an isolated chatbot.

---

## 6. Agentic Web implementation

The project includes the configuration, manifest, network description, and browser runtime needed to expose codev's agentic capabilities.

Important files include:

| File or directory | Purpose |
|---|---|
| `codev.hocon` | Source configuration for the codev agent network |
| `agent-manifest.json` | Agent and capability manifest |
| `agent-mcp.json` | MCP-related configuration |
| `codev.network.json` | Generated agent network definition |
| `runtime/` | Agent runtime implementation |
| `runtime/runner.js` | Runtime coordination and execution |
| `runtime/llm.js` | Language-model integration |
| `site-actions.js` | Root-level website action integration |
| `site.js` | Root-level website agentic functionality |
| `bridge/` | Agentic integration bridge |
| `.well-known/` | Public discovery resources |
| `public/` | Browser-accessible website resources |

The project also includes browser-accessible copies of relevant network and runtime resources under `public/`. These files serve the website and browser-facing agentic functionality.

### Network generation

The network is generated from the source configuration using the Agentic Web tooling.

The development build command is:

```bash
node "$HOME/agentic-web-source/skills/agentify-website/scripts/build_network.mjs" \
  codev.hocon \
  --manifest agent-manifest.json \
  --runtime runtime \
  --out codev.network.json
```

The Agentic Web tooling is a separate development dependency. The command assumes that its source repository has already been installed at the specified location.

The generated network file should be kept synchronized with the source configuration whenever the network changes.

---

## 7. Atlassian Confluence integration

codev includes an integration with Atlassian Confluence through an Atlassian Forge application.

The Confluence macro is named:

`codev-articles`

It allows developer articles managed through codev's integration to be displayed inside Confluence.

The Forge application uses a resolver to retrieve article information from the codev backend.

Article metadata and integration references are maintained in the codev database, while article content is stored in Confluence.

This connects codev's community knowledge capabilities with the Atlassian ecosystem.

---

## 8. Technology and architecture

The project combines a conventional web application with an agentic runtime.

| Technology | Role |
|---|---|
| Node.js | Application runtime |
| Express | Backend HTTP server |
| JavaScript | Application and agent logic |
| HTML and CSS | Website interface |
| MySQL-compatible database | Application data storage |
| TiDB Cloud | Cloud database deployment |
| Groq | Language-model inference |
| Google Gemini | AI-assisted functionality |
| Atlassian Forge | Confluence integration |
| Agentic Web runtime | Agent coordination and execution |

The backend manages application requests, database access, integrations, and AI functionality.

The website communicates with the backend and provides access to community features and the agentic control center.

The agent network adds coordination and interoperability on top of the existing platform.

---

## 9. Data and database

The database supports the main application entities, including:

- User accounts
- User profiles
- Community posts
- Articles and integration metadata
- Membership information
- Payment records
- AI usage records

The article integration maintains the information needed to associate codev articles with their corresponding Confluence pages.

The database schema is provided separately in:

`codev_db.sql`

The SQL file is intended to document the database structure and provide a reproducible starting point for database setup.

It must not contain credentials, real user records, payment information, or other private data.

---

## 10. Membership and AI functionality

codev includes a Plus membership offering.

The membership system supports additional platform capabilities, including expanded offers and requests usage and GoodOne AI functionality.

Payment handling is integrated with PayPal.

AI provider credentials must be supplied through the deployment environment and must never be committed to the public repository.

PayPal Sandbox is intended for development and testing. Live payments should only be enabled after the merchant account and payment flow have been verified.

---

## 11. Security, consent, and user control

An agentic website must not only provide capabilities. It must also make their use understandable and controllable.

codev follows these principles:

**User consent:** External agent interactions require user authorization before the partner request is made.

**Limited information sharing:** External interactions should receive only the information necessary for the approved request.

**Separation of responsibilities:** The front agent coordinates work while specialist agents handle their respective capabilities.

**Backend-managed credentials:** API keys, database passwords, and payment credentials belong in deployment environment variables, not frontend code or public source files.

**External response handling:** Responses from other agents are treated as external data and cannot automatically override codev's own instructions and policies.

---

## 12. Running the project

The project is intended to run as a Node.js web application.

### Prerequisites

- Node.js
- npm
- A compatible MySQL database or TiDB Cloud instance
- Required AI provider credentials
- Credentials for external integrations used by the deployment

### Installation

Clone the repository:

```bash
git clone https://github.com/web9211/codev-agentic-web.git
cd codev-agentic-web
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables for the database and external services.

Import the database schema from `codev_db.sql` after preparing the database configuration.

Start the application:

```bash
npm run start
```

The application uses the start script defined in `package.json`.

Never place real credentials in this README or commit a populated local environment-reference file.

---

## 13. Deployment

The backend is deployed using Render, with TiDB Cloud used for cloud database storage.

The deployment must provide the required environment configuration for the application and its external integrations.

The public website, agent network, manifest, and runtime resources should remain accessible throughout the hackathon judging period.

Development deployment:

https://codev-dabb.onrender.com

Update this URL if the deployed service changes.

---

## 14. What makes codev an agentic website?

The distinguishing feature of codev is that its agents are connected to an actual application with community features and functional capabilities.

It is not designed as a chatbot that merely talks about what a community platform could do.

It combines:

1. An existing community platform.
2. A natural-language agentic interface.
3. A coordinating agent and specialized agents.
4. A defined agent network and browser runtime.
5. An external agent integration.
6. User authorization for third-party interactions.
7. Integration with an external platform through Confluence.

This creates a foundation for websites to expose useful capabilities and participate in a broader network of cooperating agents.

---

## 15. Project direction

The longer-term direction of codev is to make community platforms more capable of participating in the agentic web.

We want people to interact with useful services without having to understand every internal application workflow.

We also want websites to remain independent products while making their capabilities accessible to authorized agents from other websites.

The idea is not to replace websites with chat interfaces.

It is to make websites more useful by allowing people and agents to interact with the capabilities those websites already provide.

**codev — Small acts matter.**

---

## Project links

- GitHub: https://github.com/web9211/codev-agentic-web
- Website: https://codev-dabb.onrender.com
- External agent partner: https://agent-atlas-phi.vercel.app/agent_atlas
