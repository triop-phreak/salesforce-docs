---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3525ac8834526fd32bd719049f4e902b54786c36074facebe1a4703a5e195acd
title: Considerations for Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e89bc46ee1c3b249a1cafefae2584be3d0d7b16818a180b92b1998a8ed2bfe
description: Review these considerations before you use Einstein generative AI.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Considerations for Einstein Generative AI

Review these considerations before you use Einstein generative AI.

## Rate Limits

For information about rate limits per model, see [Large Language Model Limits](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_limits.htm&release=264.0.0&type=5 "Understand limits for supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Limits for each model include requests per minute and token limits.").

To request a rate limit increase, contact your Salesforce account executive.

## Record Pages in Lightning App Builder

We don't recommend putting record fields into a narrow region on the right-hand side of the page when designing a custom record page in the Lightning App Builder. On pages that support Agentforce, the Einstein panel covers up content on the right-hand side of the page. If record fields are behind the Einstein panel, users who use Einstein for field generation can’t see the updated field information.

## Generative AI-Enabled Fields

If you don’t see a generative AI-enabled field icon on a record field (![Sparkle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_sparkles_inline.png)), then a prompt template isn’t supported for that field component.

#### See Also

- [Embedded Generative AI Features Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&release=264.0.0&type=5 "All embedded generative AI features support English. Some features or their components can support additional languages.")
- [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&release=264.0.0&type=5 "The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.")