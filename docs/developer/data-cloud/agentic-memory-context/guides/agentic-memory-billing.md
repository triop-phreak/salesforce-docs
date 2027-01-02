---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c90b6c135282e54a4117056ab0ba74c0edbf86c0dbeaf40b732a06728b7711ff
title: Billing Considerations for Agent Memory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/agentic-memory-billing.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33d374860cf864937aedd362acd6a32ff3491f57b1c65f145eca9b979174cbe1
products:
  - Data 360
---
# Billing Considerations for Agent Memory

Agent Memory (formerly Agent Context Engine) bills for dynamic context assembly, which happens each time an agent calls the Get Context API. Agent Memory doesn't charge for large language model (LLM) usage, such as memory extraction.

> **Note:** Pricing for the Flex Credits meter will be announced later.

## What Agent Memory Bills For

- **Billed:** Dynamic context assembly. Each Get Context API call assembles context for an agent from memories, conversation history, profile data, and context packs. See [Get Context](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-context.html).
- **Not billed:** LLM usage, such as the LLM calls that extract memories and generate summaries from conversations.



## See Also

- [_Salesforce Help_: Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5)
