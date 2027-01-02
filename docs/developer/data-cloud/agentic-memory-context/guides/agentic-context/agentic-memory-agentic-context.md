---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12909baa1a9bc4823298b078ebfc5c69643dd4c2e17e15a2651df660407c4e11
title: Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/agentic-context/agentic-memory-agentic-context.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agentic-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7921ecd8281be994d97fd463ecc4292080f02f7c850909beaa9433222dd586de
products:
  - Data 360
---
# Context

Assemble and deliver relevant context to your agents on each conversational turn. The GetContext API aggregates memories, conversation history, and profile data from your data space, applies governance rules, and returns a composed context payload in an agent-friendly format optimized for LLM consumption.

**REQUIRED EDITIONS**

Available in: All Editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## How Agent Context Works

When an agent calls the GetContext API, Data 360 performs these operations.

1. Identifies the relevant real-time data graphs for the specified individual and agent.
2. Retrieves conversation data, session summaries, profile memories, and additional data from real-time data graphs.
3. Applies governance filters (object-level security, field-level security, record-level security) and agent-level access control.
4. Returns the context in a text format optimized for LLM consumption.

## Context Sources

The GetContext API retrieves context from these real-time data graphs.

| Source Type                      | Data Provided                                                                                                                 |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Profile                          | Profile-level data including extracted memories (facts, preferences) and summary information linked to the individual.        |
| Conversation                     | Conversation-level data including recent messages, session summaries, and interaction history for the specified conversation. |
| Additional real-time data graphs | If configured during agent registration, these are included as additional data sources when available.                        |

## Response Format

The GetContext API returns a structured response containing context entries categorized by source type. Each entry includes a source category (such as Profile or Conversation) and the context content formatted as text optimized for direct injection into an LLM prompt. The response also includes a unique context ID for tracing and debugging purposes.

For the complete response schema, field descriptions, and sample payloads, see [Get Context](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-context.html).

## Governance

Agent Context applies governance at every stage of context assembly.

- Source data is filtered by object-level security (OLS), field-level security (FLS), and record-level security (RLS) before inclusion in context.
- Agent-level access control restricts which agents can access which data.
- All governance is applied transparently so agents receive only the data they're authorized to see.

## See Also

- [Memory](https://developer.salesforce.com/docs/data/agentic-memory-context/agentic-memory/agentic-memory-about.md)
- [_Salesforce Developer_: Get Context](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-context.html)
