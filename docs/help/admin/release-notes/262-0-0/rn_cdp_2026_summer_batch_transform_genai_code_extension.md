---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd4a5217fb387e973d9c3da2760a14963836921729b8bc3e87488455fd3dafa
title: Make Generative AI Calls from Code Extension Batch Transform Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_batch_transform_genai_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_batch_transform_genai_code_extension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dc6bb5c6fbdff057c7ac454a042459b6b08d9aedee0ffa18ddb09e9521a85f2
description: Generate text during a batch data transform to summarize, classify, or enhance records at scale. Send prompts and data from a data lake object (DLO) or data model object (DMO) to a configured generative AI model, then write the generated content to a target DLO or DMO. Code extension functions already support generative AI calls.
products:
  - Cross Cloud
release: "262"
---
# Make Generative AI Calls from Code Extension Batch Transform Scripts

Generate text during a batch data transform to summarize, classify, or enhance records at scale. Send prompts and data from a data lake object (DLO) or data model object (DMO) to a configured generative AI model, then write the generated content to a target DLO or DMO. Code extension functions already support generative AI calls.

**Where:** This change applies to Data 360 Enterprise, Unlimited, and Developer editions. Not available in Government Cloud.

**When:** This feature is available for batch data transforms starting in July 2026.

**How:** In your code extension script, read source data, call an available generative AI model to generate text, and write the results to your target DLO or DMO.

#### See Also

- [_Salesforce Developer Help_: Use the LLM Gateway in a Custom Script](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-llm-gateway-in-custom-script.html)