---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdeb0c66305d1c48bcc0d216ff6c36da82c44e4bcb727e64463f6d42c05914da
title: Set Up Agent Memory with the Data 360 MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/ace-set-up-with-data-360-mcp.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-set-up-with-data-360-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec1cf32ab492b285c65f8fee0b28c72fcd5cca57fee56137cd58eae2ce83152
products:
  - Data 360
---
# Set Up Agent Memory with the Data 360 MCP Server

Register agents, create context packs, and add context packs to agents from an AI client, such as ChatGPT or Claude, without opening Data 360. Connect your client to the Salesforce-hosted Data 360 MCP server, and then ask the client in plain language to do each task. The client calls the Data 360 MCP tools for you.

| User Permissions Needed                              |                 |
| ---------------------------------------------------- | --------------- |
| To view Agent Memory setup:                          | View Data 360   |
| To set up Agent Memory with the Data 360 MCP server: | Manage Data 360 |



## Before You Begin

- Use a sandbox or test org with API version 66.0 or later. Try each task there before you use it in production.
- Turn on the Data 360 MCP server. See [Activate MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html).
- Create an external client app for your AI client. See [Create an External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html).
- Connect your AI client to the Data 360 MCP server, and sign in as the user who does the setup. See [Connect an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html). For ChatGPT, see [Connect ChatGPT](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/chatgpt.html).



To check the connection, ask your client to list the data spaces that you can access.

## Register an Agent

Ask your client to register the agent, and include the agent's details in the same message.

- Agent name and agent API name. The API name must be unique in your org.
- What the agent does
- Agent type: User Agent or Enterprise Agent
- Agent platform, such as LangGraph or Other
- Context data space

Example prompt:

```text
Register an agent named Order Support with the API name Order_Support_Agent. It helps customers check their deliveries. It's an Enterprise Agent built on Other, and its context data space is default. Tell me when the registration is active.
```

Example response:

```text
Order Support is active. Its API name is Order_Support_Agent, and its agent data space and context data space are default.
```

The agent can't use Agent Memory until its status is Active. After you register an agent or activate a context pack, wait a few minutes before you send conversations. Agent Memory drops any conversations that it receives before Data 360 finishes refreshing the metadata. To check the status later, ask your client to show the agent's registration. For details about each setting, see [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/set-up-agentic-memory/agentic-memory-agent-registration.md).



## Create and Activate a Context Pack

Ask your client to create a context pack from your Markdown file, check its data needs, and activate it. Include the context pack's name, API name, and data space. For the Markdown format, see [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/context-packs/ace-context-pack.md).

Example prompt:

```text
Create a context pack named Order Status (Plain Language) with the API name Order_Status_Plain_Language in the default data space, using the Markdown below. Check its data needs. If they're ready, activate it.
```

Paste your Markdown after the prompt.

Example response:

```text
Order Status (Plain Language) is active. The order status data need passed the data catalog check with a limit of one order.
```

The client can activate the context pack only if at least one data need is ready. To fix a data need that isn't ready, edit its description, and then ask the client to check the data needs again.

## Associate Context Packs with an Agent

Ask your client to associate the context packs with the agent. To make one of them the starter context pack, say so in the same message. The context packs must be active in the agent's context data space.

Example prompt:

```text
Associate the Order Status (Plain Language) context pack with Order Support, and make it the starter context pack. Keep the agent's other context packs. Then show me the agent's context packs.
```

Example response:

```text
Order Status (Plain Language) loads first when a session starts. Order Status and ConversationStarter remain active and available on demand.
```

## Considerations

- A context pack API name must be unique in your org and can have up to 40 characters.
- When your client changes an agent's context packs, it replaces the agent's whole list. In your prompt, ask the client to keep the context packs that the agent already uses.
- The client runs each task with your user's access. Sign in as a user who can access the data space.

## See Also

- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/set-up-agentic-memory/agentic-memory-agent-registration.md)
- [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/context-packs/ace-context-pack.md)
- [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/context-packs/ace-associate-context-pack.md)
- [_Salesforce Developer_: Data 360 MCP Server Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.html)
