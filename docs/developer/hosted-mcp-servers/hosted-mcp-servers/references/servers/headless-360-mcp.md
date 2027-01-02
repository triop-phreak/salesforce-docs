---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aec91a8057d6935e0d0e768a0739f3673876ed9ef690427970d7f24c892be7e
title: Headless 360 MCP Server (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/headless-360-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a68e39fa24628b041ec051dac9b838bf5e8139313b260e10d6ca00cb6c11cbc3
products:
  - Salesforce Platform
---
# Headless 360 MCP Server (Beta)

> **Important:** The Headless 360 MCP Server is being replaced by the [Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md) and will be retired on March 8, 2027. If you use the Headless 360 MCP Server, migrate to the Salesforce MCP Server. See [About the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/salesforce-mcp-server.md).

> **Beta:** The Headless 360 MCP Server is a Beta Service. You can choose to try this Beta Service at your sole discretion. Any use of the Beta Service is subject to the applicable [Beta Services Terms](https://www.salesforce.com/company/legal/agreements/).

The `platform/headless-360` server brings the full breadth of Salesforce to any MCP-aware agent through a single connection. Instead of exposing thousands of features as individual tools, the server provides four tools backed by a continuously growing library of Salesforce operations. Your agent's tool surface stays small and stable while the set of actions it can take scales independently.

Use this server to let agents do tasks such as:

- Query, create, and update Salesforce records
- Manage users, including creating, deactivating, freezing, and assigning permission sets and permission set licenses
- Read, write, and deploy Apex triggers
- Build event-driven integrations with platform events, Change Data Capture, and event relays
- Create named credentials, including authentication mechanisms, endpoints, and certificate handling
- Manage Commerce Cloud Orders

At beta launch, the server offers dozens of operations, with most focused on Setup tasks for admins. The library grows with each release to cover more of what admins, developers, and business users can do across Salesforce. Your agent discovers what's currently available at runtime through Discover.

**Note:** The Headless 360 MCP Server isn't the same as the Data 360 MCP Server. The Data 360 server works only with Data 360 data. The Headless 360 server works across all of Salesforce.

## Prerequisites

- **API version:** v67.0 and later
- **External Client App** configured with the `mcp_api` scope
- **MCP client** installed and configured with OAuth authentication

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/setup/setup-overview.md).

## Server URL

Use these server URLs to access the production and sandbox versions of the `headless-360` server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/headless-360`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless-360`

## Activate the Beta Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **headless-360** in the list of servers.
3. Click **Activate**.

## Example Prompts

- "Create a user for our new sales rep and assign the Sales permission set."
- "Tell me about what opportunities I should focus on today."
- "Log a call in Salesforce."
- "Deactivate the user account for a departing employee."
- "Build an integration that sends events to AWS when Account records change."
- "Set up a named credential for our external inventory service."

## Available Tools

The `platform/headless-360` server provides four tools that map to how an agent moves through a request. Use them in this order for the best result.

- Discover: finds the actions your agent can take
- Describe: returns the full specification for an action
- Dispatch: runs the chosen action
- Dispatch (Read-Only): runs read-only actions

### 1. Discover — find actions by intent

Takes your agent's interpretation of a request and runs a semantic search across an index of available Salesforce operations. It returns a ranked set of candidate operations, so agents spend less time finding the right action.

**Internal name:** `discover`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "query": {
      "type": "string",
      "description": "Natural language description of what you want to do (e.g., 'enable digital lending', 'create a permission set'). Hybrid semantic + keyword search across the API corpus."
    },
    "limit": {
      "type": "integer",
      "description": "Maximum number of results to return.",
      "minimum": 1,
      "maximum": 50,
      "default": 10
    },
    "domain": {
      "type": "string",
      "description": "Optional AIP-103 domain filter (e.g., 'platform', 'commerce', 'service'). Leave unset to search all domains."
    },
    "resultType": {
      "type": "string",
      "description": "Optional filter: 'endpoint' for individual API operations, 'sor' for multi-step Setup Operation Recipes. Leave unset to search both.",
      "enum": ["endpoint", "sor"]
    }
  },
  "required": ["query"],
  "additionalProperties": false
}
```

### 2. Describe — get the specification for an action

Returns the technical contract for an operation, including the APIs, parameters, dependencies, and ordered steps. Your agent uses this tool to verify that Discover returned the right result and to understand the steps needed to complete the action.

**Internal name:** `describe`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "description": "The qualified operation ID (e.g., 'setup.platform.named-credentials.getNamedCredentials') or SOR ID (e.g., 'SlackSetupAssistant') to describe. Bare operation IDs are accepted as a fallback."
    }
  },
  "required": ["id"],
  "additionalProperties": false
}
```

### 3. Dispatch — run an action

Invokes the chosen operation. Dispatch routes the request to the correct endpoint and enforces the access guard before anything runs.

**Internal name:** `dispatch`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "description": "The complete URL to call (e.g., https://api.example.com/v1/users)"
    },
    "method": {
      "type": "string",
      "description": "HTTP method to use",
      "enum": ["GET", "POST", "PUT", "DELETE", "PATCH"]
    },
    "headers": {
      "type": "object",
      "description": "Optional HTTP headers as key-value pairs",
      "additionalProperties": true
    },
    "body": {
      "type": "object",
      "description": "Optional request body (for POST, PUT, PATCH methods)"
    },
    "queryParams": {
      "type": "object",
      "description": "Optional query parameters as key-value pairs",
      "additionalProperties": true
    }
  },
  "additionalProperties": false,
  "required": ["url", "method"]
}
```

Record creation and editing through Dispatch is supported for all custom objects and many standard objects. Attempting to modify an unsupported object triggers an error message similar to this: `FUNCTIONALITY_NOT_ENABLED: update is not supported for entity type`. An AI agent can then summarize or rephrase this error for the user in clearer language.

Objects that use Lightning web component overrides or Visualforce action overrides aren't supported.

Record saves adhere to the same required-field and read-only-field validation rules enforced in Lightning Experience. Saving a record is prevented only when the same save would be blocked for a user editing directly in Lightning. Record deletion isn't supported. To delete a record, do so directly in Salesforce.

**Note:** If a user has the Customize Application user permission and their `userType = "Builder"`, then no agentic validations are performed and the interaction is subject to normal API access control.

### 4. Dispatch (Read-Only) — run read-only actions

Invokes the chosen operation in read-only mode. This tool never changes data or configuration—it's for when your agent only needs to retrieve information.

**Internal name:** `dispatch_readonly`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "description": "The complete URL to call (e.g., https://api.example.com/v1/users)"
    },
    "method": {
      "type": "string",
      "description": "HTTP method to use (restricted to GET for read-only access)",
      "enum": ["GET"]
    },
    "headers": {
      "type": "object",
      "description": "Optional HTTP headers as key-value pairs",
      "additionalProperties": true
    },
    "queryParams": {
      "type": "object",
      "description": "Optional query parameters as key-value pairs",
      "additionalProperties": true
    }
  },
  "additionalProperties": false,
  "required": ["url", "method"]
}
```

## Understand How Security Works

Every Salesforce Hosted MCP transaction runs as the authenticated user, scoped through an External Client App with the `mcp_api` scope. Object permissions (CRUD), field-level security (FLS), sharing rules, profile permissions, and permission sets all apply. If you can't perform an action in Salesforce, your agent can't perform it through the MCP server. The audit trail attributes every action to you.

The Headless 360 server follows the same practices that apply across all Salesforce Hosted MCP servers. For full guidance, see [Security Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/best-practices/security-best-practices.md) and [General Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/best-practices/general-best-practices.md).

One practice deserves special attention with this server: be deliberate about the permissions you grant at the client level. Most MCP clients let you set tool-level restrictions, so configure your client to require your approval before it runs a tool that changes org configuration or alters or deletes data on your behalf. This step is especially important for admins and developers, who carry wide-ranging permissions. As a best practice, make configuration changes in a sandbox or Developer org before you apply them in production.

## Related Resources

- [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md) (for Data 360 customer data access)
- [Standard MCP Servers Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md)
- [Salesforce Hosted MCP Servers on GitHub](https://github.com/forcedotcom/mcp-hosted)
