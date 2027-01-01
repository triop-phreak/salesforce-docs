---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cec8a9f30ab1b12611d829a4e3b5e628c17ade620967681a7739bcbd0a986f2
title: Setup and Configuration of the Notify Travel Plans Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_notify_travel_plans_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d46b3fd1ddbc890d2a02436e0bf08857a3e3e72c222d1469b350a90014f6660
description: Use Service Process Studio to enable the Notify Travel Plans service process to give your service reps an easy-to-follow process for capturing upcoming travel plans of your customers.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Notify Travel Plans Service Process for Retail Banking

Use Service Process Studio to enable the Notify Travel Plans service process to give your service reps an easy-to-follow process for capturing upcoming travel plans of your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

  
| TYPE | NAME | WHAT IT DOES |
| --- | --- | --- |
| API Endpoint | /customers/{customerId}/travel-notifications | Triggers the fulfillment flow to process the request in MuleSoft (or other middleware). |
| Integration Definition | FSC\_NotifyTravelPlans | Calls the API to submit a client’s request in the card management system. |
| Apex | fscserviceprocess.NotifyTravelPlansIntegrationProvider | Implements the business logic required for the service process integration. |
| Omniscript | FSC/NotifyTravelPlans | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | Process Notify Travel Plans | Orchestrates the request processing flow, triggered by a record update, and takes action based on the outcome. |
| Service Process Template | Notify Travel Plans | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSC/NotifyTravelPlans/Multi-Language | Adds an Omniscript to the action launcher component. |

- **[Assign Permissions for the Notify Travel Plans Service Process for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    To use the Notify Travel Plans service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Notify Travel Plans Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce
- **[Create an Integration Definition for the Notify Travel Plans Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    The Notify Travel Plans Service Process uses the FSC\_NotifyTravelPlans integration definition. It calls the API to submit the client’s travel request in the card management system. You can use this integration definition, or create your own.
- **[Clone the Omniscript for the Notify Travel Plans Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Notify Travel Plans service process. Use the Omniscript as it is, or customize it to meet your business needs.
- **[Clone the Notify Travel Plans Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_notify_travel_plans_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Notify Travel Plans request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Notify Travel Plans Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_notify_travel_plans_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Notify Travel Plans service process for customer interactions.
- **[Create a Notify Travel Plans Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_notify_travel_plans_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Notify Travel Plans service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Notify Travel Plans Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store information that a customer provides. The Notify Travel Plans service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Notify Travel Plans Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_notify_travel_plans_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Notify Travel Plans Omniscript. If you have an existing action launcher deployment, add the Notify Travel Plans Omniscript to it.
- **[Add the Notify Travel Plans Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_account_page_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    Add the Notify Travel Plans action launcher component to the account page layout to give your users quick access to the Notify Travel Plans Omniscript.
- **[Add the Notify Travel Plans Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_card_record_page_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Notify Travel Plans Omniscript.
- **[Configure State and Country or Territory Picklists for Notify Travel Plan Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country or Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.