---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b37b301642e07d7d4b812c086cc7e6518a6e63c311aa56251401062d1eae3ab
title: GPT-5, GPT-5-Mini, and O3 Reroute Dates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_gpt_5_reroute.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gpt_5_reroute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4815fd807b5ebce7f38f475c386404620810e81fcc5caabc3bbd067844344c5
description: GPT-5 and GPT-5 Mini model requests will be rerouted January 27, 2027. O3 model requests are rerouted December 11, 2026.
products:
  - Cross Cloud
release: "264"
---
# GPT-5, GPT-5-Mini, and O3 Reroute Dates

GPT-5 and GPT-5 Mini model requests will be rerouted January 27, 2027. O3 model requests are rerouted December 11, 2026.

- GPT-5 is being replaced by GPT-5.6-Sol
    - GPT 5.6 Sol does not support batch processing. Existing batch jobs will be routed to GPT 5.4.
- GPT-5-Mini is being replaced by Salesforce Koa Express
    - At launch, requests using Koa Express are only processed in the U.S. If your org has **Enable In-Region Model Requests Only** enabled and is not based in the U.S., then GPT-5 Mini requests route to GPT-5.6 Luna instead.
    - Koa Express does not support multi-modal requests yet. Multi-modal requests will be routed to GPT-5.6 Luna instead.
    - Koa Express does not support batch processing. Existing batch jobs will be routed to GPT 5.4.
- O3 is being replaced by GPT-5.6-Sol

We recommend that you test your prompts and applications with the new model in Prompt Builder and AI Models as soon as possible, because expected responses can change.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** GPT-5 and GPT-5 Mini Family and O3 model requests will be rerouted January 27, 2027. O3 model requests are rerouted December 11, 2026.

#### See Also

- [_Salesforce Help_: Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US)
- [_Agentforce Developer Guide_: Supported Models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html)