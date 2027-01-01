---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 053908ea06365bf0aa103c2a370d62c911ef35d031c2885372aeb2478c319f0e
title: Setup and Configuration of the Initiate Automated Customer Account Transfer Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_setup_configure_xml.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_setup_configure_xml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e9f320d7b616912468fad653f7c2a592c188819429425e5609a461cca614655
description: Your customers can use the Initiate Automated Customer Account Transfer (ACAT) service process to raise requests for transferring securities from one trading account to another, at a different brokerage firm or bank.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Initiate Automated Customer Account Transfer Service Process

Your customers can use the Initiate Automated Customer Account Transfer (ACAT) service process to raise requests for transferring securities from one trading account to another, at a different brokerage firm or bank.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

  
| Type | Name | What it does |
| --- | --- | --- |
| API Endpoint | /InvestmentAccounts/{accountId}/Acats | Triggers the fulfillment flow to process the request in MuleSoft (or other middleware). |
| Integration Definition | FSC\_InitiateAutomatedAccountTransfer | Calls the API to submit a client’s request in the core banking system. |
| Apex | fscserviceprocess.FSCWlthInitAutomatedAcctTrfrIntegPrvd | Implements the business logic required for the service process integration. |
| Omniscript | FSCWlth/AutomatedCustomerAccountTransfer | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | Process Wealth Automated Customer Account Transfer Request | Orchestrates the request processing flow, triggered by a record update, and takes action based on the outcome. |
| Service Process Template | Initiate Automated Account Transfer | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSCWlth/AutomatedCustomerAccountTransfer/Multi-Language | Adds an Omniscript to the Action Launcher component. |

- **[Assign Permissions for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Initiate Automated Customer Account Transfer service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_mulesoft_named_cred.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create an Integration Definition for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_integration_definition.htm&release=264.0.0&type=5)**  
    The Initiate Automated Customer Account Transfer service process uses the FSC\_InitiateAutomatedAccountTransfer integration definition. It calls the API to submit the client’s Initiate Automated Account Transfer request to the core banking system. Use this integration definition, or create your own.
- **[Clone the Omniscript for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Initiate Automated Account Transfer service process. Use the Omniscript as it is, or customize it to meet your business needs.
- **[Clone the Initiate Automated Customer Account Transfer Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_clone_activate_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions for submitting an Initiate Automated Customer Account Transfer request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Initiate Automated Customer Account Transfer Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_incorporate_company_logo.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Initiate Automated Customer Account Transfer service process for customer interactions.
- **[Create an Initiate Automated Customer Account Transfer Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Provide a personalized and seamless experience for your users by creating a unique version of the Initiate Automated Customer Account Transfer service process.
- **[Add Data Attributes for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_add_data_attributes.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Initiate Automated Customer Account Transfer service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create an Initiate Automated Customer Account Transfer Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_initiate_acat_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Initiate Automated Customer Account Transfer Omniscript. If you already have an Action Launcher deployment, add the Initiate Automated Customer Account Transfer Omniscript to it.
- **[Add the Initiate Automated Customer Account Transfer Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_add_acat_action_account_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Initiate Automated Account Transfer Omniscript by adding the Initiate Automated Customer Account Transfer Action Launcher component to the account page layout.
- **[Configure State and Country or Territory Picklists for the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_configure_state_country_picklists.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.