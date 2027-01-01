---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fc01a14dd35bbf29413901ae8fd1d2569669a09f3aae5f05233f347022dbde9
title: Improved Prompt Template Batch Processing with Supported Models in Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_prompt_template_batch_improvements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_prompt_template_batch_improvements.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36ae5046e7e10c0c00242c796a828ea952e01a191188573c7c9b450fc95ac0db
description: Some model providers now support batch processing natively, increasing the maximum number of requests per job. When using models that support native batch processing in Flow, there is a limit of 50,000 items per day.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improved Prompt Template Batch Processing with Supported Models in Flow

Some model providers now support batch processing natively, increasing the maximum number of requests per job. When using models that support native batch processing in Flow, there is a limit of 50,000 items per day.

These models support native batch processing:

- GPT 4.1
- GPT 4.1 Mini
- GPT 4 Omni
- GPT 4 Omni Mini
- GPT 5
- GPT 5 Mini
- OpenAI GPT 4 Omni Mini
- Bedrock Claude Haiku 4.5
- Bedrock Claude Sonnet 4.5

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** This feature is available starting the week of 2/2.

#### See Also

- [Prompt Template Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_generate_prompt_response.htm&language=en_US)