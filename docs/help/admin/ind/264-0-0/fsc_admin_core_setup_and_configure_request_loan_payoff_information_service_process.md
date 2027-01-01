---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101beb360b75dce4d75831c082e2c3c9373c12c9e62955cad496d4fde25b5f6f
title: Setup and Configuration of the Request Loan Payoff Statement Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configure_request_loan_payoff_information_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configure_request_loan_payoff_information_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18140551ae56fe526caa12394d6be93f588cf598e110d7a6dcd80832af40d4e4
description: Use the Service Process Studio to enable the Request Loan Payoff Statement service process to give your customers a simplified process to securely request for their loan information.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Request Loan Payoff Statement Service Process for Retail Banking

Use the Service Process Studio to enable the Request Loan Payoff Statement service process to give your customers a simplified process to securely request for their loan information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

  
| TYPE | NAME | WHAT IT DOES |
| --- | --- | --- |
| API Endpoints | /api/{accountType }/{cardsourceSystemId}/Payoff/Details?payoffDate={payoffDate} | Triggers the fulfillment flow to process the request in MuleSoft (or other middleware). |
| Integration Definition | FSC\_RequestLoanPayoffStatement | Calls the API to submit a client’s request in the loan management system. |
| Apex | fscserviceprocess.RequestLoanPayoffStatementIntegPrvd | Implements the business logic required for the service process integration. |
| Omniscript | FSC/RequestLoanPayoffStatement | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | Process Loan Payoff Statement Request | Orchestrates the request processing flow, triggered by a record update, and takes action based on the outcome. |
| Service Process Template | Request Loan Payoff Statement | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSC/RequestLoanPayoffStatement/Multi-Language | Adds Omniscript to the Action Launcher component. |

- **[Assign Permissions for the Retail Banking Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    To use the Request Loan Payoff Statement service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create an Integration Definition for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    The Request Loan Payoff Statement service process uses the fscserviceprocess.RequestLoanPayoffStatementIntegPrvd integration definition. It calls the API to submit the client’s loan payoff statement request to the loan management system. Use this integration definition, or create your own.
- **[Clone the Omniscript for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_omniscript_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    Clone the FSC/RequestLoanPayoffStatement Omniscript and then activate the new version of the Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Request Loan Payoff Statement service process. Use the Omniscript as is, or customize it to meet the needs of your business.
- **[Clone the Request Loan Payoff Statement Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_request_loan_payoff_statement_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Loan Payoff Statement Request flow orchestration to show your users the step-by-step instructions for submitting a Loan Payoff Statement request for a client. Customize the flow to meet your business needs.
- **[Create an Apex Class for Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_apex_class_for_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    Create an Apex class to send an email with an attachment to the user who requests for a loan payoff statement.
- **[Incorporate Your Company Logo in Request Loan Payoff Statement Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_request_loan_payoff_statement_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use the logo with the Request Loan Payoff Statement service process for customer interactions.
- **[Create a Request Loan Payoff Statement Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_loan_payoff_statement_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Provide a personalized and seamless experience for your users by creating a unique version of the Request Loan Payoff Statement service process.
- **[Add Data Attributes for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Request Loan Payoff Statement service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Request Loan Payoff Statement Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_loan_payoff_statement_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Request Loan Payoff Statement Omniscript. If you already have an Action Launcher deployment, add the Request Loan Payoff Statement Omniscript to it.
- **[Add the Action to the Account Page for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_account_page_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Request Loan Payoff Statement OmniScript, add the Request Loan Payoff Statement Action Launcher component to the account page layout.
- **[Configure State and Country or Territory Picklists for Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_loan_payoff.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.