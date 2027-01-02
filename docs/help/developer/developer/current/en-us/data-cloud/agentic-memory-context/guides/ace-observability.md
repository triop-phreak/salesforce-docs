---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abebabc0e50a9d989a983b1c2c8e11ba82c872a046fc7ac798f25e0c70d6c220
title: Agent Memory Observability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/ace-observability.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-observability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2fbdd9e4597df7a71bb0ca8ebf75fd3720a86bb4bbc4c66926d2c61b05ee4c8
products:
  - Data 360
---
# Agent Memory Observability

See whether your agents get the context they need, whether memory works, and what fails and why. Observability for Agent Memory (formerly Agent Context Engine) reports counts, latency, and errors for context retrieval, conversation capture, and memory extraction, broken down by agent and time.

## What You Can Monitor

| Service           | What It Does                                                                                                                    | What You Can Monitor                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Context Retrieval | An agent requests context from Agent Memory, such as profile data, conversation history, memories, and data from context packs. | Success, partial, and failure rates, calls per day, and results by context pack. |
| Memory Write      | Agent Memory stores a conversation turn so that the agent can recall it later.                                                  | Writes per day, failure rate, and conversations created.                         |
| Memory Extraction | Agent Memory extracts memories, such as profile facts, preferences, and summaries, from conversations.                          | Memories created, memories per conversation, and the mix of memory categories.   |

For each service, you can also monitor the average response time in milliseconds over any time window. You can also monitor the error rate, the top error codes, the agents affected, and when each error last occurred.

Each context retrieval request gets one of these results.

- **Success:** Every source returned data.
- **Partial:** Some context returned, but at least one source failed.
- **Failed:** No usable context returned.



## Turn On Observability

Observability for Agent Memory is part of Unified Observability. When you turn on Unified Observability, Agent Memory starts capturing observability data. See [Manage Third-Party Agents with the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app.htm&type=5).

Storing and querying observability data consumes Flex Credits.



## Find the Observability Data

Agent Memory stores observability data in the [Telemetry Metrics](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telemetrymetricsdmo-dmo.html) data model object (DMO), `ssot__TelemetryMetrics__dlm`. The DMO is in the data space that you selected when you turned on Unified Observability, usually the default data space. Query the DMO with Data 360 SQL.

## Ask Questions About the Data

Ask about the observability data in plain language, and get answers without writing queries.

- **Hive:** Hive is the Data 360 agent for planning, setup, and implementation, and it includes the Agent Memory Observability skill. In the Data 360 app, open the **Hive** tab, and ask your questions. You can also ask Agentforce Coworker, which passes the questions to Hive.
- **Your own LLM client:** Connect an LLM client, such as Claude, to your org through the Data 360 MCP server, and then ask your questions. See [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-set-up-with-data-360-mcp.md).

For example, ask these questions.

- What were the context retrieval success, partial, and failure rates in the last 24 hours, compared to the daily average over the previous 7 days?
- Which context packs had the most partial or failed retrievals this week?
- What are the top error codes for memory writes in the last 7 days, and which agents hit them?
- How many memories were extracted yesterday, by category?
- Has the average context retrieval latency changed since last week?
- Which agents made the most context retrieval calls this week, and what was each agent's failure rate?



## See Also

- [Agent Memory Data Model](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-data-model.md)
- [Billing Considerations for Agent Memory](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-billing.md)
- [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-set-up-with-data-360-mcp.md)
