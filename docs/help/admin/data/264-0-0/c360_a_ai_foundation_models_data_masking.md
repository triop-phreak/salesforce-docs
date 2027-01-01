---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b721a95722fb9618f57a093518f1e91d7c7f4e69b899765054f44ae03b6fb8ad
title: Data Masking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_foundation_models_data_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_data_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1a52fe2633d046b5cea23fa3b4373d209dfed561e7eb332ed731dfe1d37dbd0
description: Data masking settings in your Salesforce org and Model Playground determine the privacy of sensitive information and how that data is surfaced in a prompt response. Org-level settings are enabled by default.
products:
  - Data 360
release: "264"
---
# Data Masking

Data masking settings in your Salesforce org and Model Playground determine the privacy of sensitive information and how that data is surfaced in a prompt response. Org-level settings are enabled by default.

When you create or update a model configuration, enable data masking in the Model Playground prompt settings. When enabled, data masking prevents data from leaving the Einstein Trust Layer to third-party large language models during testing and masks all sensitive data in a prompt response. When you disable the setting, sensitive data, such as names, birth dates, and email addresses, are no longer masked during testing.

At the org-level, the Einstein Trust Layer detects and masks selected sensitive data for models deployed in production.

#### See Also

- [_Salesforce Help_: Data Masking](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Trust Layer Region Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5&language=en_US)