---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fbf8292bc915c8a1a373b37bce81c07601d4ecbad1c579588c2e1786c32ffd8
title: Context API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-context-api.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-context-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1945576217be6491aa04d22cb4d303e5965664365462477dc8ec32759e01b3b
products:
  - Data 360
---
# Context API

Retrieve assembled context for agents from Agent Memory (formerly Agent Context Engine) in Data 360. The Context API aggregates memories, conversation history, and profile data, applying governance rules before returning a composed context payload optimized for LLM consumption.

**Available in:** All editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

> **Note:** Unlike the Conversation and Memory APIs, `agent_id` is a **query parameter**, not a header, for the GET context endpoint. When `agent_id` is supplied, the data space is resolved from the agent's runtime configuration.
