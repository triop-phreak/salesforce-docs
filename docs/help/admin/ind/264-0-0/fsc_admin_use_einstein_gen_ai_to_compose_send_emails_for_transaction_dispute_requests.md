---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb9bc4817b363f030340076bd6a19c436897a6b8cb5de0d842401781ea6fa55
title: AI-Generated Dispute Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_use_einstein_gen_ai_to_compose_send_emails_for_transaction_dispute_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_use_einstein_gen_ai_to_compose_send_emails_for_transaction_dispute_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a8903110b26c97fe6355df4cab79dcfc1dd1aabcf35d86b858816f5059233fc
description: Give your dispute case owners the access to AI-powered prebuilt email prompt templates. Dispute case owners use the prompt templates to compose and send emails to customers to acknowledge dispute submission and to convey dispute closure.
products:
  - Financial Services
release: "264"
---
# AI-Generated Dispute Communications

Give your dispute case owners the access to AI-powered prebuilt email prompt templates. Dispute case owners use the prompt templates to compose and send emails to customers to acknowledge dispute submission and to convey dispute closure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

The prebuilt email templates use flows to get the required dispute-related data from Salesforce. The retrieved data and the context is passed to a Large Language Model (LLM) to generate relevant responses based on the stage that the dispute is in in the resolution process. Use these templates as they're or customize them to suit your business needs.

Implementing AI-generated dispute communications requires coordinating several components, such as prompt builder templates, flow orchestration, and user permissions. You configure your Salesforce instance to trigger specific prompt templates after a dispute submission or closure. Einstein Trust Layer makes sure that all customer data remains secure during the generation process. After the setup is complete, dispute case owners can review and customize AI-generated drafts directly within the dispute and dispute item records before sending.

- **[Considerations for Setting Up Dispute-Related Emails](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_gen_ai_tdm_before_you_begin.htm&release=264.0.0&type=5)**  
    There are certain points to consider before you set up dispute-related emails by using Einstein Generative AI.
- **[Flows to Compose and Send Dispute-Related Emails](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_flows_provided_to_compose_and_send_dispute_related_emails.htm&release=264.0.0&type=5)**  
    When a dispute record is created or a dispute item record is updated, the record-triggered flows associated with the records aren’t in the active state. For your dispute case owners to compose and send emails, you must activate the flows. The flows provided to compose and send dispute-related emails to customers are in the disputemanagement namespace.
- **[Email Prompt Templates to Generate Responses with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_email_prompt_templates_provided_to_generate_responses_with_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    The Transaction Dispute Request Acknowledgment Email and Transaction Dispute Request Closure Email prompt templates give you a headstart when you dispute-related communications. You can infuse relevant context and the data the prompt templates need from various dispute-related records and a prompt flow.
- **[Enable Transaction Dispute AI to Access Email Prompt Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_transaction_dispute_ai.htm&release=264.0.0&type=5)**  
    Give users access to AI-powered service features, such as prompt templates. Dispute case owners use the Financial Services email prompt templates to create and send customized emails for transaction dispute requests.
- **[Authorize Users to Compose and Send Dispute-Related Emails](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_permissions_to_users_to_compose_and_send_dispute_related_emails.htm&release=264.0.0&type=5)**  
    To access and run the prebuilt email prompt templates in the email composer, assign the appropriate permission sets to your users.
- **[Create Flow Orchestrators Used to Send Dispute-Related Emails](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_and_activate_flow_orchestrators_used_to_send_dispute_related_emails.htm&release=264.0.0&type=5)**  
    The Send Dispute Acknowledgement Email and Send Dispute Item Closure Email record-triggered flow orchestrations create work items for dispute case owners when a dispute request is submitted and when a dispute item’s status is updated to Settled. Within these records, dispute case owners can open the email composer and draft emails to customers by using the prebuilt email templates and Einstein Generative AI.
- **[Add the Work Guide Component to Dispute and Dispute Item Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_the_work_guide_component_to_dispute_and_dispute_item_record_pages.htm&release=264.0.0&type=5)**  
    To help dispute case owners access their work items, add the flow orchestration work guide component to the dispute and dispute item record pages.