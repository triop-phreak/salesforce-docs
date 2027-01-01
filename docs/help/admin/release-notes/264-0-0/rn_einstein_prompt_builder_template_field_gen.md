---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c4ce95935586be8e30f77782d4a4bcc361f905348dd1cf93af4f8c29929fb3
title: Keep Field Generation Responses Focused on Business Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_prompt_builder_template_field_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_field_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38717e876528dd5afb3e9466f72b942ca993e1f8654d1a1ef6e36f3b76c2c7f
description: By default, field generation follow-up refinement requests aren't validated to ensure relevance to business requests. This means users can make unrelated, non-business requests within the field generation panel. To steer users back to your specific business goals, turn on the new Validate Field Generation Refinements setting in Setup. This limits the agent's focus entirely to field generation-related activity, ensuring your Einstein credits are spent only on relevant business use cases.
products:
  - Cross Cloud
release: "264"
---
# Keep Field Generation Responses Focused on Business Use Cases

By default, field generation follow-up refinement requests aren't validated to ensure relevance to business requests. This means users can make unrelated, non-business requests within the field generation panel. To steer users back to your specific business goals, turn on the new Validate Field Generation Refinements setting in Setup. This limits the agent's focus entirely to field generation-related activity, ensuring your Einstein credits are spent only on relevant business use cases.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Service add-on, or included in Agentforce 1 Editions. Generative AI is available in Lightning Experience.

**When:** This feature is available starting in September 2026.

**Why:** To customize how field generation responses are refined under this new setting, use the new \[Prompt Template Label\] prompt template. With it, you can change the model used for response refinement or adjust response parameters to better fit your business needs.

**How:** From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**. Make sure that Einstein Setup is turned on in your org. In the Prompt Builder Settings section, turn on **Validate Field Generation Refinements**.

To use the new prompt template, in the Quick Find box, enter Prompt Builder, and select **Prompt Builder**. Click the Validate Field Generation Refinements template. You can use the template as-is, or save a new version of it if you want to make customizations.

#### See Also

- [Field Generation Refinements Now Respect Your Selected Model](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_field_gen_model.htm&release=264.0.0&type=5 "Previously, follow-up responses from Einstein in the field generation panel used the Salesforce default LLM instead of the model assigned to your field generation prompt template. Follow-up and refinement responses are now generated from the model that you selected in the prompt template.")
- [_Salesforce Help_: Limit Field Generation Responses to Business-Related Activity](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_field_generation_validate_refinements.htm&language=en_US)
- [_Salesforce Help_: Create a Field Generation Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_field_gen_prompt_template.htm&language=en_US)