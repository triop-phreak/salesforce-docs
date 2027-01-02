---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d308b433d376ef1544698ca22e1e1128dd4a86c04d04990a0e618e244694454b
title: Get Started with Agentforce Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/get-started-agents.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-agents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d2da00845e41c93402e51ccc43f4050d2d75c8d5529807ba736e7f903ecb7a6
products:
  - Agentforce
---
# Get Started with Agentforce Integrations

Bring the power of conversational AI to your business with Agentforce agents. Build a trusted and customizable AI assistant that empowers your users to get more done in Salesforce. Accelerate your Agentforce integration with our APIs and other developer resources.

**note:** Beginning in April 2026, agent **topics** are now called **subagents**. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation

| Feature or API                                                                                                     | Description                                                                           | Build Agents | Test Agents | Use Agents |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ------------ | ----------- | ---------- |
| [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script/agent-script.md)                                                                     | Scripting language for building agents with natural language and programmatic control | Yes          |             |            |
| [Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx/agent-dx.md)                                                                            | Pro-code tools for Salesforce CLI and VS Code                                         | Yes          | Yes         | Yes (\*)   |
| [Agentforce Python SDK](https://github.com/salesforce/agent-sdk/tree/main)                                         | Programmatic agent creation and management                                            | Yes          |             |            |
| [Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api/testing-api-get-started.md)                                                            | Programmatic test automation                                                          |              | Yes         |            |
| [Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api/agent-api-get-started.md)                                                                  | Chat with agents via REST API                                                         |              |             | Yes        |
| [Custom Connections](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections/custom-connections.md)                                                   | Connect external chat clients to the Agent API with structured response formats       |              |             | Yes        |
| [Agentforce Mobile SDK](https://developer.salesforce.com/docs/agentforce-mobile-sdk/guides/agentforce-mobile-sdk.md)                            | Integrate Agentforce into your mobile app                                             |              |             | Yes        |
| [Enhanced Chat v2](https://developer.salesforce.com/docs/ai/agentforce/guide/enhanced-chat/get-started-enhanced-chat.md)                                                   | Create customer-facing web chat experiences in Service Cloud                          |              |             | Yes        |
| [Enhanced In-App Chat SDK](https://developer.salesforce.com/docs/service/messaging-in-app/guide/introduction.html) | Create and customize Service Cloud-based chat experiences in mobile apps              |              |             | Yes        |
| [ADL API](https://developer.salesforce.com/docs/ai/agentforce/guide/adl/adl.md)                                                                                            | Create and manage data libraries programmatically                                     |              |             |            |
| [Export Session Tracing Data](https://developer.salesforce.com/docs/ai/agentforce/guide/session-tracing/otel-api.md)                                                       | Extract a single, unified JSON view of a full agent session trace                     |              |             |            |
| [Platform Events](https://developer.salesforce.com/docs/ai/agentforce/guide/platform-events/platform-events.md)                                                            | Connect agents to event-driven integrations by publishing and subscribing to events   |              |             | Yes        |

(\*) Agentforce DX provides the `agent preview` Salesforce CLI command, which you can use to interact with an active agent for testing purposes.

**note:** Looking for developer solutions to build and enhance Agentforce actions? See [Build and Enhance Agentforce Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.md).

## Build Agents

Build agents programmatically using Agentforce developer tools. For information about the underlying agent metadata structure, see [Agentforce Metadata Types](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadatav67.html).

### Build Agents Using Agent Script

Agent Script is the language for building agents in Agentforce Builder. Script combines the flexibility of natural language instructions for handling conversational tasks with the reliability of programmatic expressions for handling business rules. In script, you use expressions to define if/else conditions, transitions, and other logic; set, modify, and compare variables; and select subagents and actions. You can build predictable, context-aware agent workflows that don’t rely on interpretation by an LLM.

- [Get Started with Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script/agent-script.md)

### Build Agents Using Agentforce DX

Use pro-code tools such as Salesforce CLI and VS Code to create and manage agents.

- [Build Agents with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx/agent-dx.md)

### Build Agents with Agentforce Python SDK

The Agentforce Python SDK provides a programmatic way to create, manage, and deploy AI agents in Salesforce.

- [Agentforce Python SDK Reference](https://github.com/salesforce/agent-sdk/tree/main)

## Test Agents

Use Testing API, Agentforce DX, or the Testing Center to test your Agentforce agents.

| Feature Name                                                                                   | Access Method | Test Definition Format | [Custom Evaluations Support](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api//testing-api-custom-evaluation-criteria.md) | Description                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | ------------- | ---------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**Testing Center**](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm) | UI            | CSV                    | No                                                                                     | Generate and run tests through the Salesforce UI.                                                                                                                                                                                                                   |
| [**Agentforce DX**](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx/agent-dx-test.md)                                               | Command Line  | YAML                   | Yes                                                                                    | Salesforce CLI extension that can author, deploy, and run agent test specifications.                                                                                                                                                                                |
| [**Testing API**](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api/testing-api-build-tests.md)                                    | Code          | XML                    | Yes                                                                                    | Direct API access using [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_types_list) and [Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm). |

## Chat with Agents

Chat with AI agents programmatically and deploy customer-facing use cases.

### Chat with Agents Using Agent API

Use the Agent API to communicate with AI agents directly from an API. Start sessions, send messages to the AI agent, receive messages, and end sessions with the API.

- [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api/agent-api-get-started.md)

You can also access an invocable action to chat with an agent. See [Calling an Agent from a Flow or Apex Class](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_apex.htm) in Salesforce Help.

### Chat with Agents Using Enhanced Chat

For Service Cloud use cases, you can connect and deploy Service agents to external chat channels. Enhanced Chat v2 provides Javascript web APIs to pass context events.

- [Get Started With Enhanced Chat v2](https://developer.salesforce.com/docs/ai/agentforce/guide/enhanced-chat/get-started-enhanced-chat.md)

## Integrate Agents into Mobile Apps

Integrate AI agents into your customer-facing mobile app with an SDK.

### Integrate Agents Using the Agentforce Mobile SDK

The Agentforce Mobile SDK empowers you to integrate Salesforce's feature-rich, trusted AI platform directly into your native iOS and Android mobile applications. By leveraging the Agentforce Mobile SDK, you can deliver cutting-edge, intelligent, and conversational AI experiences to your mobile users, enhancing engagement and providing seamless access to information and actions.

- [Get Started with Agentforce Mobile SDK](https://developer.salesforce.com/docs/agentforce-mobile-sdk/guides/agentforce-mobile-sdk-overview.md)

### Integrate Agents Using the Enhanced In-App Chat SDK

The Enhanced In-App Chat SDK enables you to deliver a modern, highly customizable messaging experience directly inside your native mobile applications. You can connect and deploy Service agents to external chat channels for Service Cloud use cases. Its human-in-the-loop design enables seamless escalation from Agentforce agent to human service rep with full conversation context.

- [Get Started with Enhanced In-App Chat](https://developer.salesforce.com/docs/service/messaging-in-app/guide/introduction.html)

## Build and Enhance Agentforce Actions

Actions are the building blocks that enable your Agentforce agents to perform tasks and interact with data. You can create custom actions to extend your agent's capabilities and enhance the user experience with rich interfaces and detailed responses.

- [Build and Enhance Agentforce Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.md)

## See Also

- _Salesforce Help_: [Agentforce Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm)
- _Salesforce Help_: [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm)
- _Trailhead_: [Agents and Agentforce Basics](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics)
