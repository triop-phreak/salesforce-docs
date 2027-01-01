---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d01b538dee5ac67a5a22c9c8f8c9464ede3d01378381b49e1d88a5812d74b0d
title: Record Summary Prompt Templates for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_record_summary_prompt_templates_for_fsc_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_record_summary_prompt_templates_for_fsc_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66eac27e72a043054eda3a79338d056b2ea818bd532824a0bb23f2d6fed284b4
description: To generate summaries of Account, Insurance Policy, and Claim records, the Einstein Copilot for Insurance or Einstein Summary for Insurance uses record summary prompt templates.
products:
  - Insurance
release: "264"
---
# Record Summary Prompt Templates for Insurance

To generate summaries of Account, Insurance Policy, and Claim records, the Einstein Copilot for Insurance or Einstein Summary for Insurance uses record summary prompt templates.

The prompt templates are:

- **Summarize Insurance Account**: Creates a plain text summary based on the Account record. The summary includes the account relationship, related insurance policies, and claims.
- **Summarize Insurance Policy**: Creates a plain text summary based on the Insurance Policy record. The summary includes critical data such as coverage details, policy type, and renewal date.
- **Summarize Insurance Claim**: Creates a plain text summary based on the Insurance Claim record. The summary includes critical data such as date of loss, current claim status, and description.

[Template-triggered prompt flows](https://help.salesforce.com/s/articleview?id=platform.flow_concepts_trigger_prompt_template_capability.htm&type=5) in the Prompt Builder provide data to these prompt templates.

These prompt flows are ready for use:

- FSC Insurance GenAI: Summarize Insurance Account
- FSC Insurance GenAI: Summarize Insurance Policy
- FSC Insurance GenAI: Summarize Insurance Claims

To customize the available prompt templates, go to Prompt Builder, edit the template, and save it as a new template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note To avoid misleading results or hallucinations, deactivate the active template version before you activate the new version of the prompt template.

SEE ALSO

[Get to Know Prompt Builder](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_get_to_know.htm&type=5)

[Set Up Einstein Generative AI](https://help.salesforce.com/s/articleview?id=ai.generative_ai_enable.htm&type=5)

[Enable Prompt Builder](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_enable.htm&type=5)

[Use Multiple Versions of a Prompt Template](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_use_multiple_versions.htm&type=5)

[Changing LLM Configurations](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_changing_llm_configurations.htm&type=5)

[Activate and Deactivate Prompt Templates](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_activate_deactivate_templates.htm&type=5)