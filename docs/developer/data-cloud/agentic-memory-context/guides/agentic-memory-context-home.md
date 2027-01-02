---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e8dd1bf96cd13ae1c1a0ac3dedf6ed7d48f72f4f8338d047364b6a761812fb3
title: Agent Memory in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/agentic-memory-context-home.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-context-home.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acff55bee8a307267c594cdc30767d7d037b9695901a68a451831c54cf250acb
products:
  - Data 360
---
# Agent Memory in Data 360

Give your agents the ability to remember past conversations, learn user preferences, and retrieve relevant context automatically using Agent Memory (formerly Agent Context Engine) in Data 360. By grounding agent responses in persistent memory and structured data, your agents provide continuity across sessions, personalize interactions, and make intelligent decisions based on complete customer understanding.

You can register agents, configure memory extraction and governance, and retrieve context using different modes depending on your data and interaction needs.

**REQUIRED EDITIONS**

Available in: All Editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## Key Capabilities

Agent Memory provides your agents with these core capabilities.

- **Persistent conversation memory:** Agents maintain awareness of what happened in past sessions, such as topics discussed, decisions made, and actions taken, without replaying full conversation transcripts.
- **Automated knowledge extraction:** Data 360 extracts facts, preferences, and summaries from agent conversations at a periodic cadence to increase understanding of each individual over time.
- **Governed context delivery:** The GetContext API assembles and delivers the right context to agents on demand and respects your org's security model including object-level, field-level, and record-level access controls.
- **Multi-agent continuity:** Because all memory is linked to a Unified Individual in your data space, users experience continuity regardless of which agent they interact with. Agents retain all context during handoffs.
- **Real-time availability:** Conversations, session summaries, and profile memories become available for context retrieval within seconds of ingestion.

## Use Cases for Agent Memory

Consider these use cases for Agent Memory.

- **Multi-turn technical support:** Agents remember prior conversations, steps already attempted, and error messages observed across sessions. This eliminates repeated explanations to accelerate resolution.
- **Sales conversations:** Agents recall prospect preferences mentioned in earlier calls and surface relevant options immediately to create personalized and connected experiences.
- **Web agent interactions:** Agents read browsing and search history to understand what shoppers are looking for and narrow results accordingly without requiring explicit input.
- **Agent handovers:** When conversations transfer between agents, context flows seamlessly. The receiving agent is aware of previous discussions without requiring the user to repeat information.
- **Employee assistant scenarios:** An internal HR agent remembers an employee's prior leave requests, benefits selections, and ongoing accommodation needs without requiring them to re-explain their situation.

## Agent Context SDK

The Agent Context SDK is the preferred way to connect your agents to Agent Memory. Use it to connect without calling the Agent Memory APIs directly. The SDK is a Python library with adapters for LangGraph, Claude Agent SDK, Google ADK, OpenAI Agents SDK, and Microsoft Foundry. It sends each conversation turn to Agent Memory and retrieves context for the agent on later turns. See [Agent Context SDK](https://github.com/salesforce-misc/agent-context-sdk).

Install the SDK from the Python Package Index (PyPI). The package includes the core clients and all five adapters.

```bash
pip install agent-context-sdk
```

To get started, see the README, quickstart, and examples in the [Agent Context SDK repository](https://github.com/salesforce-misc/agent-context-sdk). Salesforce provides the SDK under the Salesforce Public Code License.

If your agent isn't built on one of these frameworks, see [Ways to Connect an Agent to Agent Memory](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-ways-to-connect-agent.md).



## See Also

- [Governance and Access Control](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/governance/agentic-memory-governance.md)
- [_Salesforce Help_: Data Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&type=5)
- [_GitHub_: Agent Context SDK](https://github.com/salesforce-misc/agent-context-sdk)
- [_PyPI_: agent-context-sdk](https://pypi.org/project/agent-context-sdk/)
