---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39e3bb3c30f1b8ccec6f3638c60cf47f418683849fbc013cb70c7f5fd7213e03
title: Salesforce Koa Express Is Generally Available
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_koa_express_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_koa_express_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbdd0b8b9c8e00eb43b420612e5e7e16e5fc8260b29270585b9c142788e3802
description: The Salesforce Koa Express model is ready for use in production with a rate limit of 1,000 requests per minute. You can use this model in any supported feature, such as in a prompt template.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Koa Express Is Generally Available

The Salesforce Koa Express model is ready for use in production with a rate limit of 1,000 requests per minute. You can use this model in any supported feature, such as in a prompt template.

Requests using Koa Express are processed within the U.S. If your org has **Enable In-Region Model Requests Only** enabled and is not based in the U.S., you must use a different model.

Automated watermarking isn’t supported for outputs from this model and this feature will be coming soon. Please select another available model if your use case requires watermarking.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of December 7, 2026.

**Who:** These models are available to Salesforce customers with Data Cloud and Einstein permission sets.

**How:** Use Prompt Builder, AI Models, and the Models API to build and test prompts with all our supported models.

#### See Also

- [_Salesforce Help_: Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US)
- [_Agentforce Developer Guide_: Supported Models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html)