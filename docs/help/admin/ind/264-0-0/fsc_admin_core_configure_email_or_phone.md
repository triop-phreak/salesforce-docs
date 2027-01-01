---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d32b64a29cd90891f595f5e3ccbfd591675fddfd617cef954c07b5968be9896
title: Setup and Configuration of the Retail Banking Update Email or Phone Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_configure_email_or_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_email_or_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b108426a5343277c644ae2e6dcbf40bacc283b782e940918e9e88f9caf4eec9
description: Use the Service Process Studio to enable the Update Email or Phone service process to give your agents an easy-to-follow process for capturing the contact details of your customers.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Retail Banking Update Email or Phone Service Process

Use the Service Process Studio to enable the Update Email or Phone service process to give your agents an easy-to-follow process for capturing the contact details of your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are the artifacts and components used for this process:

  
| TYPE | NAME | WHAT IT DOES |
| --- | --- | --- |
| API Endpoint | /customers/{customerId} | Calls the outbound API endpoints in MuleSoft (or other middleware) that the fulfillment flow uses to fulfill the request. |
| Integration Definition | FSC\_UpdateEmailOrPhone | Calls the API to submit a client’s request in the core banking system. |
| Apex | fscserviceprocess.UpdateEmailorPhoneIntegrationProvider | Implements the business logic required for the service process integration. |
| Omniscript | FSC/UpdateEmailorPhone | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | Process Email or Phone Update Request | Activates record-triggered flow orchestrator whenever a request is made, attempts to process it, and acts based on the outcome. |
| Service Process Template | Update Email or Phone | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSC/UpdateEmailOrPhone/Multi-Language | Adds Omniscript to the action launcher component. |

- **[Assign Permissions for the Retail Banking Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_update_email_or_phone.htm&release=264.0.0&type=5)**  
    To use the Update Email or Phone service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_mulesoft_for_update_email_or_phone.htm&release=264.0.0&type=5)**  
    Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system.
- **[Create an Integration Definition for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_update_email_or_phone.htm&release=264.0.0&type=5)**  
    The Update Email or Phone Service Process uses the `serviceprocess.UpdateEmailorPhoneIntegrationProvider` integration definition. It calls the API to update the client’s email or phone and the financial accounts in the core banking system. You can use this integration definition, or create your own.
- **[Clone and Activate the Omniscript for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_omniscript_for_update_email_or_phone.htm&release=264.0.0&type=5)**  
    Clone and activate the IndustriesSPUpdateEmailorPhone Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Update Email or Phone service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Update Email or Phone Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_update_email_or_phone_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Update Email or Phone Salesforce Request Flow Orchestration to show your users the step-by-step instructions to submit an Update Email or Phone request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Update Email or Phone Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_company_logo_in_update_email_or_phone.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Update Email or Phone service process for customer interactions.
- **[Create an Update Email or Phone Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_update_email_or_phone_serviceprocess_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Update Email or Phone service process and enter the details.
- **[Add Data Attributes for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_data_attributes_update_email_or_phone.htm&release=264.0.0&type=5)**  
    You can create data attributes to store information that a customer provides. The Update Email or Phone service process has predefined data attributes. You can create more data attributes as needed to meet the needs of your business.
- **[Create an Update Email or Phone Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_update_email_or_phone_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Update Email or Phone Omniscript. If you have an existing action launcher deployment, add the Update Email or Phone Omniscript to it.
- **[Add the Action to the Person Account Page for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_update_email_or_phone.htm&release=264.0.0&type=5)**  
    Add the Update Email or Phone action launcher component to the person account page layout to give your users quick access to the Update Email or Phone Omniscript.