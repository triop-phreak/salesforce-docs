---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de029144ca8d6d9f429fe666e4d9edcafd44d8ef2c6d145c8e1223632710b5a7
title: Transaction Dispute Management Setup and Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_transaction_dispute_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_dispute_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ad39c622224d083c863c1e7441c987603d90d0dbb02d8bdee37b6b4587c493c
description: Setting up Transaction Dispute Management transforms your Salesforce instance into a unified workspace for resolving financial disputes. To configure Transaction Dispute Management, enable permissions, define the data model, and establish connections with external systems.
products:
  - Financial Services
release: "264"
---
# Transaction Dispute Management Setup and Configuration

Setting up Transaction Dispute Management transforms your Salesforce instance into a unified workspace for resolving financial disputes. To configure Transaction Dispute Management, enable permissions, define the data model, and establish connections with external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Transaction Dispute Management Setup Phases

To deploy a fully functional dispute resolution solution, consider these setup phases.

 
| Setup Phase | Description |
| --- | --- |
| General configuration and permissions | Assign permission sets, activate external credentials, and create an integration definition to connect with core banking systems. Configure standardized reason codes and subcodes to establish a compliant data foundation for your dispute-related records. |
| Page layouts and components | Customize page layouts to include tracking fields, such as Source System ID. Add Lightning components, such as Record Stage Overview, so dispute specialists can see the exact progress of a dispute at a glance. |
| Dispute intake | Use Unified Catalog or Service Process Studio to define the service process. Deploy Discovery Framework templates to configure compliant assessment questions, and customize Omniscripts to collect the exact evidence required by the payment network. |
| Transaction enrichment and deflection | Set up Business Rules Engine to identify inquiries for immediate deflection. Integrate with enrichment providers to show merchant details, helping customers recognize charges and preventing unnecessary chargebacks. |
| Integration with payment networks | Connect to dispute resolution platforms, such as Mastercom. Automate the bidirectional exchange of dispute details, evidence, and status updates directly from Salesforce. |
| Dispute lifecycle and automation | Create stage definitions to enforce Visa and Mastercard lifecycle rules. Use prebuilt flows to automate actions, such as chargeback submission and second presentment reviews. |
| AI for dispute emails | Configure Prompt Builder templates to help Generative AI draft consistent, empathetic acknowledgment and closure emails grounded in your dispute data. |
| Self-service dispute intake | Expose the dispute intake flow on an Experience Cloud site so customers can file disputes directly, reducing call volume for your support team. |

- **[General Configuration and Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_general_config_perm.htm&release=264.0.0&type=5)**  
    To prepare your Salesforce instance for dispute operations, assign the necessary permission sets and activate external credentials. To retrieve data from the core banking system, connect to MuleSoft and create an integration definition. To define the process for your entire dispute workflow, create and activate the service process definition.
- **[Page Layouts and Components for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_page_layouts_comp.htm&release=264.0.0&type=5)**  
    To give your service representatives and dispute specialists a unified workspace, customize the page layouts for the Case and Dispute Item objects. Add Source System ID field, and Lightning components, such as Case Details and Record Stage Overview to show the dispute's progress and integration status.
- **[Dispute Intake Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_intake_setup.htm&release=264.0.0&type=5)**  
    To guide service representatives through a structured assessment, configure the components of the dispute intake process. Define assessment questions by using the Discovery Framework sample templates. Customize the dispute intake Omniscript to capture the details needed to validate disputes accurately.
- **[Transaction Enrichment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_enrichment.htm&release=264.0.0&type=5)**  
    Facilitate the resolution of transaction disputes by enhancing transaction details through transaction enrichment. Enrichment provides additional information related to a transaction, such as merchant name, logo, and URL. By showing additional information during dispute intake, you can help your customers recall the details about the transactions they're disputing. If the enrichment providers publish an API, you can set up transaction enrichment through dispute intake Omniscript, business rules, and integration with any enrichment provider.
- **[Integrations for Dispute Resolution](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_integrations_dispute_resolution.htm&release=264.0.0&type=5)**  
    Manage the full dispute lifecycle directly within Salesforce by integrating Transaction Dispute Management with dispute resolution systems, such as Mastercom® and Visa Resolve Online (VROL). These integrations automate the bidirectional exchange of dispute details, evidence, and case statuses.
- **[Stage Management Plan for Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_stage_management_plan_transaction_dispute_management.htm&release=264.0.0&type=5)**  
    Use Stage Management to set up a smooth and efficient process for resolving transaction disputes in each stage of the dispute lifecycle.
- **[AI-Generated Dispute Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_use_einstein_gen_ai_to_compose_send_emails_for_transaction_dispute_requests.htm&release=264.0.0&type=5)**  
    Give your dispute case owners the access to AI-powered prebuilt email prompt templates. Dispute case owners use the prompt templates to compose and send emails to customers to acknowledge dispute submission and to convey dispute closure.