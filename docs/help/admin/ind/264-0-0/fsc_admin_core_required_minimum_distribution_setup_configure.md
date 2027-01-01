---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4e656cab3c44bc56c22fadf704eded771ac499e3ba3d490b8a917a527beb012
title: Setup and Configuration of the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_setup_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_setup_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6b849db552f24abd8d28e8ccbfea1786083c6a35a091921f00a5e825d5ed5e
description: Give your service reps an easy-to-follow process to help customers select payment schedules and payment options, by enabling the Set Up Required Minimum Distribution service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Set Up Required Minimum Distribution Service Process

Give your service reps an easy-to-follow process to help customers select payment schedules and payment options, by enabling the Set Up Required Minimum Distribution service process through Service Process Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

  
| Type | Name | What it does |
| --- | --- | --- |
| API Endpoint | /InvestmentAccounts/{accountId}/RMD, /InvestmentAccounts/{accountId}/Retrieve | Triggers the fulfillment flow to process the request in MuleSoft (or other middleware). |
| Integration Definition | FSCWlth\_SetupRequiredMinimumDistribution, FSCWlth\_RqrMinDstrGetBankAccountDetails | Calls the API to submit a client’s request in the core banking system. |
| Apex | fscserviceprocess.FSCWlthSetupRequiredMinDstrIntegPrvd, fscserviceprocess.FSCWlthRqrMinDstrGetBankAcctDtlIntegPrvd | Implements the business logic required for the service process integration. |
| Omniscript | FSCWlth/SetupRequiredMinimumDistribution | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | Process Wealth Setup Required Minimum Distribution | Orchestrates the request processing flow, triggered by a record update, and takes action based on the outcome. |
| Service Process Template | Set Up Required Minimum Distribution | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSCWlth/SetupRequiredMinimumDistribution/Multi-Language | Adds an Omniscript to the Action Launcher component. |

- **[Assign Permissions for the Wealth Banking Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Set Up Required Minimum Distribution service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_connect_mulesoft.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_integration_definition.htm&release=264.0.0&type=5)**  
    The Set Up Required Minimum Distribution Service Process uses the FSCWlth\_SetupRequiredMinimumDistribution and FSCWlth\_RqrMinDstrGetBankAccountDetails integration definitions. It calls the API to submit the client’s Set Up Required Minimum Distribution request to the core banking system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Set Up Required Minimum Distribution service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Set Up Required Minimum Distribution Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Set Up Required Minimum Distribution request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Set Up Required Minimum Distribution Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_incorporate_company_logo.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Set Up Required Minimum Distribution service process for customer interactions.
- **[Create a Set Up Required Minimum Distribution Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Set Up Required Minimum Distribution service process and enter the details to ensure that customers have a clear and streamlined process to set up their retirement funds.
- **[Update the Set Up Required Minimum Distribution Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_update_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Set Up Required Minimum Distribution service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Add Data Attributes for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_add_data_attributes.htm&release=264.0.0&type=5)**  
    Create data attributes to store information that a customer provides. The Set Up Required Minimum Distribution service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create Document Types for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_document_types.htm&release=264.0.0&type=5)**  
    Set up document types so that your users can select a supporting documentation type that confirms the client’s profile details.
- **[Create a Decision Matrix for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_decision_matrix.htm&release=264.0.0&type=5)**  
    Create a decision matrix and add the Set Up Required Minimum Distribution service process and document types. The Set Up Required Minimum Distribution service process uses Business Rules Engine to create rules by using decision matrices and expression sets to show a list of the valid document types that a user can select from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
- **[Create an Expression Set for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_expression_set.htm&release=264.0.0&type=5)**  
    Create an expression set to read the values in the decision matrix and populate the values in the document type.
- **[Create a Set Up Required Minimum Distribution Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Set Up Required Minimum Distribution Omniscript. If you already have an action launcher deployment, add the Set Up Required Minimum Distribution Omniscript to it.
- **[Add the Set Up Required Minimum Distribution Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_add_action_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Set Up Required Minimum Distribution Omniscript by adding the Set Up Required Minimum Distribution action launcher component to the account page layout.
- **[Configure State and Country or Territory Picklists for the Set Up Required Minimum Distribution Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_configure_state_country_picklist.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.