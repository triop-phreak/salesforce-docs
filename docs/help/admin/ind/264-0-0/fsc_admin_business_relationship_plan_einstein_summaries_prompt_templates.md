---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5767cb0f54f49c1470f8c4604c316b21e174064a8b4d1d92f45972b4f12f019c
title: Business Relationship Plan Summary Prompt Templates to Generate Responses with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_einstein_summaries_prompt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries_prompt_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f86cf82126cea45048b39042b5205a536a99d9ba73a51c56945bedeff98afdac
description: The Summarize a Relationship and Summarize an Interaction prompt templates provide structured, AI-powered insights to your users. Your users can use these templates to get a concise business summary of their client’s business and industry for the account plan, or to analyze each client meeting.
products:
  - Financial Services
release: "264"
---
# Business Relationship Plan Summary Prompt Templates to Generate Responses with Einstein Generative AI

The Summarize a Relationship and Summarize an Interaction prompt templates provide structured, AI-powered insights to your users. Your users can use these templates to get a concise business summary of their client’s business and industry for the account plan, or to analyze each client meeting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

The Summarize a Relationship prompt template uses the Get Relationship Summary Details prompt flow to give you rapid insights on win-loss trends, open opportunities, and unresolved cases. The prompt flow retrieves data from five Opportunity records, five Case records, and five Interaction Summary records under each of the five Interaction records, all of which are related to the account plan.

![Summarize a Relationship prebuilt prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/summarize_relationship_prompt_template.png)

The Summarize an Interaction prompt template uses the Get Interaction Summary Details prompt flow to give you a summary of the five most recent interactions with the client that take place in the context of an account plan objective.

![Summarize an Interaction prebuilt prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/summarize_interaction_prompt_template.png)

You can manage and customize summary prompt templates in the Prompt Builder.

#### See Also

- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)
- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)
- [Create a Field Generation Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_field_gen_prompt_template.htm&type=5&language=en_US)