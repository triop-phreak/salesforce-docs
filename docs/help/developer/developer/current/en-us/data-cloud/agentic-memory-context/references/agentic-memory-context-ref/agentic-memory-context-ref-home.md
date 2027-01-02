---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a72831a343717e549e5157a0f1ec3b95f891309a60ca91ad5a1e10f6d920ab3
title: Agent Memory API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-context-ref-home.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-context-ref-home.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7692c7ec6f1a391e37be242aea225faf4dd337675a0cf1922a4ca93b483ad9c2
products:
  - Data 360
---
# Agent Memory API Reference

Use the Agent Memory (formerly Agent Context Engine) APIs to send agent conversation data to Data 360, retrieve conversation history, and assemble governed context payloads for your agents. These APIs support the full runtime lifecycle of an agent interaction—from ingesting messages and traces to composing memory-grounded prompts for LLM consumption.

**Available in:** All editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## API Groups

The Agent Memory API is organized into these functional groups.

- **[Conversation Ingest APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-conversation-ingest-apis.md):** Create conversations and sessions, manage participants, ingest messages and traces, and close sessions and conversations. Use these endpoints to feed the memory extraction pipeline.
- **[Conversation Retrieval APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-conversation-retrieval-apis.md):** Read-only endpoints for listing conversations and sessions and retrieving full conversation Data Graphs. Use these endpoints to inspect ingested conversation state.
- **[Context API](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-context-api.md):** Retrieve assembled context payloads composed from memories, conversation history, and profile data. Use these endpoints at agent runtime to ground LLM prompts.
- **[Memory APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-apis.md):** Create, read, update, and delete memory entries. Use these endpoints to curate memories alongside the ones that automatic extraction generates.
- **[Memory Category APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md):** Create and manage custom memory categories for domain-specific memories.
- **[Memory Category Prompt APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md):** Create and manage the curation prompts that tell the extraction pipeline what to capture into a custom category.

## Authentication

The conversation, context, and memory endpoints require a Bearer JWT token in the `Authorization` header. The Memory Category and Memory Category Prompt APIs are Connect REST APIs. They require a Salesforce access token with the `cdp_api` OAuth scope.

Most JWT endpoints also require the `agent_id` header, which identifies your registered agent and resolves the data space for the request. The Get Context endpoint is the exception: it accepts `agent_id` as a query parameter.

## Prerequisites

Before you call any endpoint, complete the setup steps in [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guides/set-up-agentic-memory/agentic-memory-agent-registration.md). In particular, your agent must be registered, and your data space must be configured for Agent Memory.
