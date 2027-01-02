---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb1ded0d0b41fa5a8e6cad57f1d4fb0f10ec4f0d2556eca9f9aa43f7824fd5c
title: Agent Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/set-up-agentic-memory/agentic-memory-agent-registration.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e083c83d43d22140423d683048bcce23cb71bf2e0baf081dc3e723455a7b51e
products:
  - Data 360
---
# Agent Registration

Agent registration is a one-time setup process that provisions the infrastructure your agents need to store conversations, extract memories, and retrieve context. After you complete the prerequisites, Data 360 provisions this infrastructure automatically. When the agent reaches Active status, it can ingest conversations and return context.

You can register agents through the Data 360 UI or the Agent Memory (formerly Agent Context Engine) APIs.

## Before You Begin

- Turn on Einstein in your org. Agent Memory needs Einstein to extract memories, retrieve context, and run any feature that uses the large language model (LLM) gateway.
- Have an admin create the external client app that the agent uses to connect to Salesforce.

  

- Create and authenticate a Salesforce CRM connection in Data 360 for your org. Data 360 uses the connection to install the Individual and User data kits that Agent Memory needs. Data 360 doesn't create this connection when you register an agent.

## Register an Agent Using the UI

Register an agent to provision the infrastructure it needs to ingest conversations, extract memories, and retrieve context. After you complete the prerequisites in Before You Begin, Data 360 creates the agentic setup for your data space and provisions the rest of the infrastructure when you register your first agent.

| User Permissions Needed |                                     |
| ----------------------- | ----------------------------------- |
| To register an agent:   | Data Cloud Architect permission set |

1. In the Agent Memory app, click **Agents**, and then click **Register Agent**.

   > **Note:** When you click **Register Agent**, Data 360 starts turning on the data catalog for your org, which can take a while. You can't save a context pack as a draft or check its data until the catalog is on.

2. Enter these details. To see the Conversation Storage Data Space and optional Real-Time Data Graph fields, expand **Additional Details**.

   | Field                           | Description                                                                                                                                                                                                                                                                                                                                                         |
   | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Agent Name                      | Required. Display name for the agent.                                                                                                                                                                                                                                                                                                                               |
   | Agent API Name                  | Required. Developer name used to identify this agent in all API calls. You can't change this value after creation.                                                                                                                                                                                                                                                  |
   | What does this agent do?        | Optional. Who the agent helps, what it needs to know, and what a good answer looks like. Data 360 uses this description to recommend setup options and to describe the agent in lists. Don't list the data that the agent uses. You identify that data when you associate a context pack with the agent.                                                            |
   | Agent Platform                  | Optional. The platform that you used to build the agent: Google ADK, Claude Agent SDK, LangGraph, Microsoft Foundry, OpenAI Agents SDK, or Other.                                                                                                                                                                                                                   |
   | Agent Type                      | Required. A **User Agent** acts for the signed-in user and can access only what both the agent and that user have permission to see, such as a sales assistant that drafts follow-up emails. An **Enterprise Agent** runs with its own identity and only the agent's permissions, independent of any user, such as a nightly agent that reviews vendor contracts.   |
   | Context Data Space              | Required. The data space that the agent gets context from. The agent can use only context packs in this data space. See [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/context-packs/ace-context-pack.md).                                                                                                                                                                                      |
   | User Profile Object             | Required. The data model object that the agent uses to match the users or customers who interact with it to their profiles. The default is Individual and User.                                                                                                                                                                                                     |
   | Conversation Storage Data Space | Required. Where Data 360 stores this agent's conversations, separate from your other data. Select **Managed for me** to let Data 360 manage conversation storage, or select a data space. This data space is different from the context data space, which holds the data that the agent gets context from.                                                          |
   | Real-Time Data Graph            | Optional. A data graph that the agent uses as additional context for grounding. The list shows only data graphs that match the agent type: employee data graphs for a User Agent, and external user data graphs for an Enterprise Agent. See [Configure an Additional Real-Time Data Graph During Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-associate-rtdg-with-agent.md). |

   > **Note:** Choose the agent type based on who the agent serves. A User Agent serves employees and uses User records. An Enterprise Agent serves customers and uses Individual or Unified Individual records. The agent can use only context packs for the same audience. See [Context Pack Audience](https://developer.salesforce.com/docs/data/agentic-memory-context/context-packs/ace-context-pack.md#context-pack-audience).

   

3. Click **Save**.

Data 360 provisions the configurations listed in What Gets Created Automatically. The agent enters a Processing status and transitions to Active after everything is ready.

After you register the agent, choose the context packs that it uses. See [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/context-packs/ace-associate-context-pack.md).

> **Note:** You can't use the agent for API calls until it reaches Active status. All Conversation and Context APIs return errors for agents in Processing status.

## Register an Agent Using the API

To register an agent programmatically, send a single create agent request with your data space name. Data 360 creates the agentic setup for the data space if it doesn't exist. Data 360 turns off automatic memory extraction by default for agents that you register through the API. To turn it on, set `isMemoryGenerationEnabled` to `true`. To add real-time data graphs, include the `contextDataSources.dataGraphs` array. For complete endpoint details, request schemas, and response formats, see [Agent Configuration](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration).

## What Gets Created Automatically

When you register an agent, Data 360 creates these configurations. It doesn't create the Salesforce CRM connection or the other prerequisites in Before You Begin.

- Agentic setup for the data space, if this is the first agent in the data space.
- Ingestion API connectors and data lake objects (DLOs) to ingest raw conversations, memory, summaries, and execution traces.
- Data model objects (DMOs) and mappings to store session-level data (raw conversations, short-term memory, summaries) and profile-level data (long-term memory). See [Agent Memory Data Model](https://developer.salesforce.com/docs/data/agentic-memory-context/ace-data-model.md).
- Session data graph to capture session-level information including raw conversation data, short-term memory, and summaries.
- Profile data graphs to capture long-term memory and references to sessions. Data 360 creates two out-of-the-box profile data graphs by default: one rooted in Individual and one rooted in User.

## Agent Status

After registration, your agent moves through these status states.

| Status     | Description                                                                                    |
| ---------- | ---------------------------------------------------------------------------------------------- |
| Processing | Registration in progress. The system is provisioning infrastructure. Agent not yet usable.     |
| Active     | Registration complete. All infrastructure is working normally. Agent ready for full operation. |
| Error      | Agent facing errors. Check underlying data graphs for error details.                           |

> **Note:** After you register an agent, wait a few minutes before you send conversations to it. Data 360 refreshes the agent's metadata during this time, and Agent Memory drops any conversations that it receives before the refresh finishes.

## Edit an Agent Registration

1. In the Agent Memory app, click **Agents**.
2. On the agent's card, click the dropdown arrow, and then click **Edit Registration**.
3. Change the agent name, description, agent platform, or real-time data graph.
4. Click **Save**.

You can't change the agent API name, agent type, user profile object, context data space, or conversation storage data space after you register the agent. To change any of them, deregister the agent and register it again.

## Deregister an Agent

1. In the Agent Memory app, click **Agents**.
2. On the agent's card, click the dropdown arrow, and then click **Deregister**.

You can also deregister an agent by using the API.

> **Note:** Deregistering an agent removes agent-specific data including conversations, session history, and extracted memories associated with this agent. You can't undo this action.

## Considerations

- Agent Memory supports only the default data space for the context data space and the conversation storage data space.
- In the default data space, you can have only one active identity resolution ruleset.
- Data 360 derives agent status only from the out-of-the-box data graphs. If an additional real-time data graph is in error or still in creation, the agent remains active.
- If an additional real-time data graph is unavailable during context retrieval, Data 360 returns data from out-of-the-box sources only and includes a warning in response metadata. The agent remains fully operational.

## See Also

- [_Salesforce Developer_: Agent Configuration](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration)
