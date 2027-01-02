---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dd6c3296bccf9d1e5e1d6fa28050b65c8c73024fb1d1cbc5eaa19fecf0cb764
title: Ways to Connect an Agent to Agent Memory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/ace-ways-to-connect-agent.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-ways-to-connect-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4114cd795ced32b8cf85edc3be5cc416b91e8bd9b2a75d016d0c898105ea4e76
products:
  - Data 360
---
# Ways to Connect an Agent to Agent Memory

Connect your agent to Agent Memory (formerly Agent Context Engine) through the path that Salesforce recommends for how the agent is built. Python agents on supported frameworks use an Agent Context SDK adapter. Agents in other languages or on other platforms call the Agent Memory REST API.



## Recommended Connection Paths

Salesforce tested these paths with Agent Memory.

| If Your Agent Is Built With                                                                 | Use                                                                           | What It Does                                                                       |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| LangGraph, Claude Agent SDK, Google ADK, OpenAI Agents SDK, or Microsoft Foundry, in Python | Agent Context SDK adapter                                                     | Sends each conversation turn to Agent Memory and retrieves context on later turns. |
| Agentforce                                                                                  | Agent Memory REST API, called from an Apex, Flow, or External Services action | Calls Agent Memory from your action to get context and send conversations.         |

## Connect Agents on Other Platforms

If your agent isn't built on a platform in the recommended paths, connect it in one of these ways. Your code controls when the agent gets context and when it sends conversations to Agent Memory.

- **Other Python frameworks or custom Python code:** Call Agent Memory through the Agent Context SDK core clients.
- **TypeScript, Java, .NET, or other languages:** Call the Agent Memory REST API from your agent's backend. For example, use the REST API for OpenAI Agents SDK in TypeScript, because the SDK adapter supports only Python.
- **Low-code agent builders with HTTP tools:** Add an HTTP or REST tool that calls the Agent Memory REST API.
- **MCP clients, such as Claude or ChatGPT:** Connect through the Data 360 MCP server. An MCP connection doesn't send conversations to Agent Memory automatically. To store conversations, use the SDK or the REST API. See [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-set-up-with-data-360-mcp.md).

## See Also

- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/set-up-agentic-memory/agentic-memory-agent-registration.md)
- [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-set-up-with-data-360-mcp.md)
- [_GitHub_: Agent Context SDK](https://github.com/salesforce-misc/agent-context-sdk)
- [_Salesforce Developer_: Agent Memory API Reference](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration)
