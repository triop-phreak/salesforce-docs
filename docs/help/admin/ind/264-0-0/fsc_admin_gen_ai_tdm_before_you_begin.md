---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a69708260183341c2b54c35ac5613986dbd68261f821c42531c469ef496ce3e5
title: Considerations for Setting Up Dispute-Related Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_gen_ai_tdm_before_you_begin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_gen_ai_tdm_before_you_begin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 610f7764a38c2ddb5e190852051aa76496e0a548f99d47791150afd4a65f5283
description: There are certain points to consider before you set up dispute-related emails by using Einstein Generative AI.
products:
  - Financial Services
release: "264"
---
# Considerations for Setting Up Dispute-Related Emails

There are certain points to consider before you set up dispute-related emails by using Einstein Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

Here the considerations to set up dispute-related emails by using Einstein Generative AI.

- Turn on the Transaction Dispute AI setting in Salesforce. See [Enable Transaction Dispute AI to Access Email Prompt Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_transaction_dispute_ai.htm&release=264.0.0&type=5 "Give users access to AI-powered service features, such as prompt templates. Dispute case owners use the Financial Services email prompt templates to create and send customized emails for transaction dispute requests. ").
- The prebuilt email prompt templates used to compose and send dispute-related emails are created based on the Financial Services Email prompt template type.
- The prebuilt email prompt templates give you a headstart on setting up Transaction Dispute Management to generate efficient and personalized dispute-related emails. Use the prompt templates as they’re or customize them to suit other dispute scenarios. There are two standard prebuilt email prompt templates—Transaction Dispute Request Acknowledgment Email and Transaction Dispute Request Closure Email.
- If you customize the prebuilt email prompt templates, then the email composer shows the customized templates under the Custom section, when users click **Draft with Einstein**.
- To use Einstein Generative AI, Prompt Builder, and the Financial Services Email prompt templates, enable the EinsteinGPTPlatformAddOn, EinsteinGPTPromptBuilderAddon, and FSCServiceAIAddOn licenses in your Salesforce instance.
- Enable Einstein Generative AI in Salesforce. See [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
- Enable Prompt Builder in Salesforce. You can create and manage the prebuilt email prompt templates in Prompt Builder. See [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US).
- The record-triggered flows to compose and send dispute-related emails retrieve the email addresses of the recipients from Person Accounts and fills the To field in the email composer. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&language=en_US).

#### See Also

- [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_about_container.htm&language=en_US)
- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US)
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)