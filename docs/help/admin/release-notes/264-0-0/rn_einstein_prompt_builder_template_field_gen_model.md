---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fd4b57fb2e57e2203bc7aaf5c93fb2905dc1cda3192aedaa56e5c7fd5585511
title: Field Generation Refinements Now Respect Your Selected Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_prompt_builder_template_field_gen_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_field_gen_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bb2cb95f8809fda2dc807088f927e86ad50d61184487fff0a1c27b60e0a88fb
description: Previously, follow-up responses from Einstein in the field generation panel used the Salesforce default LLM instead of the model assigned to your field generation prompt template. Follow-up and refinement responses are now generated from the model that you selected in the prompt template.
products:
  - Cross Cloud
release: "264"
---
# Field Generation Refinements Now Respect Your Selected Model

Previously, follow-up responses from Einstein in the field generation panel used the Salesforce default LLM instead of the model assigned to your field generation prompt template. Follow-up and refinement responses are now generated from the model that you selected in the prompt template.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Service add-on, or included in Agentforce 1 Editions. Generative AI is available in Lightning Experience.

**When:** This feature is available starting in September 2026.

#### See Also

- [Keep Field Generation Responses Focused on Business Use Cases](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_field_gen.htm&release=264.0.0&type=5 "By default, field generation follow-up refinement requests aren't validated to ensure relevance to business requests. This means users can make unrelated, non-business requests within the field generation panel. To steer users back to your specific business goals, turn on the new Validate Field Generation Refinements setting in Setup. This limits the agent's focus entirely to field generation-related activity, ensuring your Einstein credits are spent only on relevant business use cases.")