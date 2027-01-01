---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 751d8d2a48c3a301a03bea5f44e524a5d7fe0b37ba73b2c64174214dfd8aa2a4
title: Use Salesforce Koa Express on the Einstein Platform (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_salesforce_koa_express_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_salesforce_koa_express_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9938692766465668bf08b40ba8cbdd69615c316b780f904471080a940ad14e46
description: We added support for Salesforce Koa Express as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
products:
  - Cross Cloud
release: "264"
---
# Use Salesforce Koa Express on the Einstein Platform (Beta)

We added support for Salesforce Koa Express as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.

Requests using Koa Express are processed within the U.S. If your org has **Enable In-Region Model Requests Only** enabled and is not based in the U.S., you must use a different model.

Automated watermarking isn’t supported for outputs from this model and this feature will be coming soon. Please select another available model if your use case requires watermarking.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This change is available starting the week of November 30, 2026.

**Who:** These models are available to Salesforce customers with Data Cloud and Einstein permission sets.

**How:** To turn on beta generative AI models, go to the Einstein Setup page.

Use Prompt Builder, AI Models, and the Models API to build and test prompts with all our supported models.

#### See Also

- [_Salesforce Help_: Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US)
- [_Agentforce Developer Guide_: Supported Models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html)