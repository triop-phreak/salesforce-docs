---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67e5efe05903e2a5e4e2ea4492edaab3d98cd8607aeeefd3cfdad663ad351f29
title: Salesforce MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/salesforce-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9692ef765700b61b0388843468973c10fc1af97c8e78cf171e7a49078b0c8c8d
products:
  - Salesforce Platform
---
# Salesforce MCP Server

The Salesforce MCP Server brings the full breadth of Salesforce to any MCP-aware agent through a single connection. Instead of exposing thousands of features as individual tools, the server provides a small, stable set of tools backed by a library of Salesforce skills. Your agent's tool surface stays the same while the set of actions it can take keeps growing.

Through the server, agents can reach over 28,000 Salesforce APIs, and more than 10,000 of them are available exclusively to MCP clients. To help agents use those APIs well, Salesforce has authored almost 1,700 skills, and counting. They cover work such as:

**For knowledge workers**

- Querying, creating, and updating Salesforce records
- Answering questions about sales, service, and marketing performance with live data, rankings, and charts
- Managing orders with Commerce Cloud Order Management, including searching, changing, canceling, and returning orders and issuing refunds and credit memos
- Planning marketing campaigns by creating them from templates, adding tactics, tasks, and goals, and running reviews
- Running B2B storefronts: managing catalogs, prices, promotions, buyer carts, and checkout, and reviewing store performance

**For admins and developers**

- Managing users and access: creating, freezing, and deactivating users and assigning permission sets and licenses
- Creating custom objects, fields, validation rules, record types, Lightning pages, tabs, and apps
- Writing, testing, and deploying Apex, including triggers, test classes, and performance scans
- Connecting to external systems with named credentials, platform events, Change Data Capture, and event relays
- Building, testing, and monitoring Agentforce agents, and setting up Data 360 data streams and segments
- Monitoring org health with Health Check and Scale Center, and running and monitoring org backups

Your agent discovers the skills available to it at runtime through the Discover tool. For an overview of the server and how to get started, see [About the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/salesforce-mcp-server.md).

## Prerequisites

- **API version:** v68.0 and later
- **Release:** 264.15 or later
- **Salesforce MCP Server activated** in your org. See [Activate the Server](#activate-the-server) in this topic.
- **Agent registered** in the Headless Toolkit App. Registering your agent sets up the External Client App for you in the background. The Salesforce MCP Server requires a registered agent, even if you already connect to other hosted MCP servers through an External Client App.
- **MCP client** installed and configured with OAuth authentication
- **Usage-based billing** enabled in production orgs. In a production org, you can't register an agent or activate the Salesforce MCP Server without usage-based billing. The Dispatch and Dispatch (Read-Only) tools will be metered when Salesforce begins charging for Headless Platform Interactions. To try the server without usage-based billing, use a sandbox or other non-production org.

For setup instructions, see the Set Up Your Org section of the Hosted MCP Servers guide.

**important:** By using, Customer acknowledges that this feature can connect to systems that are not part of the online Services (e.g., Salesforce’s support system). Data submitted to these systems will be subject to terms and conditions that are different from Customer’s Main Services Agreement (“MSA”), including the [Salesforce Program Agreement](https://www.salesforce.com/company/legal/program-agreement/), and this data will be stored and processed by Salesforce as further described in the [Salesforce Privacy Policy](https://www.salesforce.com/company/legal/privacy/).

## Server URL

Use these server URLs to access the production and sandbox versions of the `platform/headless` server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/headless`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless`

## Activate the Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **Salesforce** in the list of servers.
3. Click **Activate**.

## Example Prompts

- "Create a user for our new sales rep and assign the Sales permission set."
- "Tell me about what opportunities I should focus on today."
- "Log a call in Salesforce."
- "Build an integration that sends events to AWS when Account records change."
- "Set up a named credential for our external inventory service."

## Available Tools

The Salesforce MCP Server provides six tools. The first four map to how an agent moves through a request. Use them in this order for the best result.

- Discover: finds the skills your agent can use
- Describe: returns the full specification for a skill
- Dispatch: runs the chosen action
- Dispatch (Read-Only): runs read-only actions
- Display Widget: renders Salesforce widgets in the client
- Salesforce: opens the Salesforce home view

### 1. Discover — find skills by intent

Takes your agent's interpretation of a request and runs a semantic search across the skill library. Results are filtered by the user's context and permissions, so your agent sees only the skills that the user can actually use.

Along with skills, Discover returns Context Cards. Context Cards compile your org's metadata, such as objects, record types, fields and picklists, validation rules, and automation, into small documents that agents can read. Your agent uses them to understand how your org is customized without working through raw metadata calls. Context Cards are recomputed when your metadata changes, so you don't have to write or maintain them.

**Internal name:** `discover`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "query": {
      "type": "string",
      "description": "Natural language description of what you want to do, as a full phrase. Matched by semantic similarity against a one-line summary of each recipe, so describe the kind of task, not the specific instance: name the outcome and the Salesforce objects or features involved. Leave out record, company, and person names, IDs, and field values; they are not indexed and pull results toward unrelated recipes. Describe what you want, not how to get it. Keep acronyms as written; if you are sure what one means, add the full name beside it, never instead of it. Class names, operation ids, and API names are not indexed."
    },
    "intent": {
      "type": "string",
      "description": "Optional. The user's broader goal that this search is one step toward, in your own words. For example, an 'intent' of 'onboard a new integration to an external API' spans several steps, while the 'query' toward it is one step such as 'create a named credential'. Always send 'query' with the full detail of what you need, because 'query' must stand on its own; 'intent' adds context and never replaces it. Leave out record, company, and person names, IDs, and field values. Omit it when the request is a single step."
    },
    "limit": {
      "type": "integer",
      "description": "Maximum number of results to return. The default of 25 gives the best chance the right skill is in the list, so leave this out unless you have a reason to need fewer, such as saving context.",
      "minimum": 1,
      "maximum": 50,
      "default": 25
    },
    "domain": {
      "type": "string",
      "description": "Optional. Ranks recipes from one domain higher. Pass a domain only when the user's request clearly belongs to it, and leave this unset otherwise; an unknown value is treated as no domain. Domains:\n- 'setup-agent': Salesforce Setup and org administration: configuring and troubleshooting org settings, user access and permissions (users, profiles, permission sets, roles, groups, queues), authentication and app security (MFA, SSO, login history, connected and external client apps), org health, usage, and end-to-end feature enablement\n- 'salesforce-help': how-to, troubleshooting, error explanations, and product or developer documentation across Salesforce, including Slack, MuleSoft, Tableau, and Informatica. This includes documentation and examples to support writing or debugging code. Help provides knowledge and guidance; it does not read or change customer org data or settings\n- 'builder-central': Salesforce Builder Central: building applications and agents through requirements, project planning, UI design, code and metadata generation, validation, preview, deployment, and publication; configuring and troubleshooting org settings, user access and permissions, authentication and app security, org health and usage, end-to-end feature enablement, and business record operations"
    },
    "resultType": {
      "type": "string",
      "description": "Currently ignored; leave it unset.",
      "enum": ["endpoint", "sor"]
    }
  },
  "required": ["query"],
  "additionalProperties": false
}
```

### 2. Describe — get the specification for a skill

Returns the technical contract for a skill, including the APIs, parameters, dependencies, and ordered steps. Your agent uses this tool to verify that Discover returned the right result and to understand the steps needed to complete the action.

**Internal name:** `describe`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "description": "A skill id ('skillUri') from a discover result, or an operation id from an earlier describe result. Do not make up ids."
    }
  },
  "required": ["id"],
  "additionalProperties": false
}
```

### 3. Dispatch — run an action

Invokes the chosen operation. Agents use Dispatch to create, read, update, and delete records, and to run the other actions that skills describe. Dispatch routes the request to the correct endpoint and enforces the access guard before anything runs. Admins can turn off Dispatch or require user approval before it runs. See Govern Dispatch in this topic.

**Internal name:** `dispatch`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "description": "The relative API path to call, copied from the 'path' of a describe result or a recipe step's 'api'. Examples: '/headless/invoke/platform/named-credential', '/services/data/v66.0/connect/communities'. Send it exactly as returned, including any version segment: no host, no edits, not an absolute https:// URL."
    },
    "method": {
      "type": "string",
      "description": "HTTP method to use: the method describe reports for this path (a recipe step's 'api' is 'METHOD path').",
      "enum": ["GET", "POST", "PUT", "DELETE", "PATCH"]
    },
    "headers": {
      "type": "object",
      "description": "Optional HTTP headers as key-value pairs. The call is already authenticated as the running user, so do not set an Authorization header.",
      "additionalProperties": true
    },
    "body": {
      "type": "object",
      "description": "Optional request body (for POST, PUT, PATCH methods). Build it from the request schema describe returns for this operation. Do not invent field names."
    },
    "queryParams": {
      "type": "object",
      "description": "Optional query parameters as key-value pairs. Pass them here instead of appending a query string to 'url'.",
      "additionalProperties": true
    },
    "writeMode": {
      "type": "string",
      "description": "Optional write-mode hint from the user's intent: 'direct' for a developer/admin building or customizing the org, 'checked' for a business user performing an operational task. Advisory only.",
      "enum": ["direct", "checked"]
    },
    "skillUri": {
      "type": "string",
      "description": "The 'skillUri' of the skill this call executes, as returned by discover or describe."
    }
  },
  "required": ["url", "method"],
  "additionalProperties": false
}
```

### 4. Dispatch (Read-Only) — run read-only actions

Invokes the chosen operation in read-only mode. Use it when your agent only needs to get information, like looking up records, checking settings, or running a report.

Read-only means the action doesn't change your data. Salesforce enforces this on its side by watching the whole transaction, including any Apex or flows the action runs. If anything in the transaction tries to insert, update, or delete data, Salesforce stops the request before it's saved, rolls back the transaction, and returns an `INVALID_OPERATION` error: "DML operation is not allowed during a read-only dispatch. The dispatch_readonly tool restricts all data modifications." Nothing is written.

The check holds no matter which MCP client or agent sends the request. If your agent gets this error, the action needs write access, so use the Dispatch tool instead.

User consent applies to Dispatch (Read-Only) the same way it applies to Dispatch. See Govern Dispatch in this topic.

**Internal name:** `dispatch_readonly`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "description": "The relative API path to call, copied from the 'path' of a describe result or a recipe step's 'api'. Examples: '/headless/invoke/platform/named-credential', '/services/data/v66.0/connect/communities'. Send it exactly as returned, including any version segment: no host, no edits, not an absolute https:// URL."
    },
    "method": {
      "type": "string",
      "description": "HTTP method to use. Use the general dispatch tool for any other method.",
      "enum": ["GET"]
    },
    "headers": {
      "type": "object",
      "description": "Optional HTTP headers as key-value pairs. The call is already authenticated as the running user, so do not set an Authorization header.",
      "additionalProperties": true
    },
    "body": {
      "type": "object",
      "description": "Optional request body (for POST, PUT, PATCH methods). Build it from the request schema describe returns for this operation. Do not invent field names."
    },
    "queryParams": {
      "type": "object",
      "description": "Optional query parameters as key-value pairs. Pass them here instead of appending a query string to 'url'.",
      "additionalProperties": true
    },
    "skillUri": {
      "type": "string",
      "description": "The 'skillUri' of the skill this call executes, as returned by discover or describe."
    }
  },
  "required": ["url", "method"],
  "additionalProperties": false
}
```

### 5. Display Widget — render Salesforce widgets

Renders a Salesforce widget in MCP clients that support rich UI. Widgets are built with Headless Experience Layer (HXL), so clients can render Salesforce-authored widgets in tool responses.

The tool supports two modes. In `dynamic` mode, your agent authors the widget definition and passes it in `widgetDefinition`. In `salesforce_widget` mode, your agent names a Salesforce-defined, skill-bundled, or Lightning Type widget by its `resourceUri` and passes the widget's data in `props`, and the server builds the widget definition.

Display Widget follows the MCP Apps (MCP-UI) specification. Widgets render only in MCP clients that support the MCP Apps UI extension. In other clients, the tool doesn't display anything.

**Internal name:** `display_widget`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "resourceType": {
      "description": "Which render mode. \"dynamic\": author the widget definition yourself and pass it as `widgetDefinition`. \"salesforce_widget\": name a Salesforce-defined, skill-bundled or Lightning Type widget by `resourceUri` and pass its `props`; the server builds the widget definition. Required.",
      "enum": ["dynamic", "salesforce_widget"]
    },
    "widgetDefinition": {
      "type": "object",
      "description": "Used with resourceType \"dynamic\": the widget definition you authored, as a tree of nodes: interface Node { definition: string; type?: 'block' | 'region'; attributes?: Record<string, unknown>; children?: Node[]; } — type defaults to 'block', so omit it for blocks. The root node is { \"definition\": \"tile/widget\", \"children\": [ <tile blocks> ] }. Each tile block is { \"definition\": \"tile/<name>\", \"attributes\": {...}, \"children\": [...] }; only \"definition\" is required."
    },
    "resourceUri": {
      "type": "string",
      "description": "Used with resourceType \"salesforce_widget\": which widget to render, addressed by its resource URI exactly as Core returns it: `ui://widget/standard/<name>`, for a widget defined in Core or bundled in a skill; or `ui://widget/lightningType/<fqn>`, for a Lightning Type rendition in Core. The server builds that widget's definition from `props`."
    },
    "widget_resource_uri": {
      "type": "string",
      "description": "Deprecated alias of resourceUri; use resourceUri."
    },
    "props": {
      "type": "object",
      "description": "Used with resourceType \"salesforce_widget\": the data bound into the chosen widget (its field values). Missing fields are skipped."
    }
  },
  "required": ["resourceType"]
}
```

### 6. Salesforce — open the Salesforce home view

Opens the Salesforce home view in the MCP client. This tool drives a UI element in OpenAI clients such as ChatGPT.

**Internal name:** `salesforce_home`

Request Schema:

```json
{
  "type": "object",
  "properties": {}
}
```



## Govern Dispatch

Admins control how agents use Dispatch from the **Governance** tab on the server's page in Setup (**Setup** > **MCP Servers** > **Salesforce**). Dispatch actions always respect user permissions and agent scopes.

- **Dispatch.** Turn Dispatch on or off for the server.
- **User Consent for Dispatch.** Choose whether users must approve an action before an agent runs it through Dispatch. When approval is required, the user gets a pop-up in Salesforce that describes the action and asks them to approve or deny it. Choose one of these modes:

  - **Don't require consent**: Agents run Dispatch actions without asking the user.
  - **Require consent every 15 minutes**: The user approves Dispatch actions, and each approval lasts 15 minutes.

  These modes apply to both Dispatch and Dispatch (Read-Only). When consent is required, users approve read-only actions too. Individual skills can also require approval, regardless of the server setting.

## Understand How Security Works

Every Salesforce MCP Server transaction runs as the authenticated user, through the agent that you registered in the Headless Toolkit App. Object permissions (CRUD), field-level security (FLS), sharing rules, profile permissions, and permission sets all apply. If you can't perform an action in Salesforce, your agent can't perform it through the MCP server. The audit trail attributes every action to you.

The Salesforce MCP Server follows the same practices that apply across all Salesforce Hosted MCP servers. For full guidance, see the Security Best Practices and General Best Practices topics in the Hosted MCP Servers guide.

### Know What Agents Can Do with Your Permissions

Depending on the connected user's permissions, an agent connected to the Salesforce MCP Server can write and deploy Apex, create and activate flows, install packages, and run existing Apex and flows.

Consider these risks before you connect an agent:

- **Agents can act in unexpected ways.** An agent can misread a request, hallucinate, or follow malicious instructions hidden in content it processes (prompt injection). When that happens, it acts with the connected user's permissions.
- **Changes outlive the session.** Apex, flows, and packages that an agent creates or installs keep running for other users after the agent's session ends.
- **System mode goes beyond the user's permissions.** Apex and flows that run in system mode can access data and perform actions that the connected user can't.

When you grant these permissions to a user who connects an agent, you accept the risk that the agent uses them in ways you didn't intend. Connect agents only with users who have the permissions that their tasks require. For admin and development work, connect agents to a sandbox or Developer Edition org and test changes before you deploy them to production. To add oversight, require user consent for Dispatch. See [Govern Dispatch](#govern-dispatch) in this topic.



## Related Resources

- [Standard MCP Servers Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md)
- [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md) (for Data 360 customer data access)
- [Headless 360 MCP Server (Beta, retiring March 8, 2027)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.md)
- [Salesforce Hosted MCP Servers on GitHub](https://github.com/forcedotcom/mcp-hosted)
