---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baacb4accd3aa681e45f32b00c50f5f3b0dab87c391fb97e44cff535e19c5f8c
title: Email Prompt Templates to Generate Responses with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_email_prompt_templates_provided_to_generate_responses_with_einstein_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_email_prompt_templates_provided_to_generate_responses_with_einstein_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36ea031e0889c374973074f6d75389970357b6ff4124bc131298b0071e1ea66
description: The Transaction Dispute Request Acknowledgment Email and Transaction Dispute Request Closure Email prompt templates give you a headstart when you dispute-related communications. You can infuse relevant context and the data the prompt templates need from various dispute-related records and a prompt flow.
products:
  - Financial Services
release: "264"
---
# Email Prompt Templates to Generate Responses with Einstein Generative AI

The Transaction Dispute Request Acknowledgment Email and Transaction Dispute Request Closure Email prompt templates give you a headstart when you dispute-related communications. You can infuse relevant context and the data the prompt templates need from various dispute-related records and a prompt flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

The Transaction Dispute Request Acknowledegment Email prompt template uses the Get Dispute and Dispute Item Details prompt flow to pull the dispute-related data from Salesforce.

![Transaction Dispute Request Acknowledgment Email prebuilt prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/ack_prompt_template.png)

The Transaction Dispute Request Closure Email prompt template uses fields from the dispute item record to retrieve the dispute-related data from Salesforce.

![Transaction Dispute Request Closure Email prebuilt prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/closure_prmpt_template.png)

You can manage and customize the email prompt templates in Prompt Builder.

#### See Also

- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)
- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)