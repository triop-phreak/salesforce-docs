---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8bfae5a2479ef33b03c8cafe7fcec4eb4ac15c91adafe288151aec6247146d3
title: Setup and Configuration of the Estate Planning Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_estate_planning_setup_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_setup_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e220c902645e569ce14fe5fc1ec523ba2e64101413377bfa8146d573404a6df8
description: Use Service Process Studio to enable the Estate Planning service process to give your service reps an easy-to-follow process for capturing estate planning requests of your customers.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Estate Planning Service Process

Use Service Process Studio to enable the Estate Planning service process to give your service reps an easy-to-follow process for capturing estate planning requests of your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

  
| Type | Name | What it does |
| --- | --- | --- |
| API Endpoint | /customers/{customerId} | Triggers the fulfillment flow to process the request in MuleSoft (or other middleware). |
| Integration Definition | FSCRtl\_EstatePlanning | Calls the API to submit a client’s request in the core banking system. |
| Apex | fscserviceprocess.FSCRtlEstatePlanningIntegrationProvider | Implements the business logic required for the service process integration. |
| Omniscript | FSCRtl/EstatePlanning | Gives a guided path for completing the request intake process. |
| Flow Orchestrator Work Guide | ProcessEstatePlanning | Orchestrates the request processing flow, triggered by a record update, and takes action based on the outcome. |
| Service Process Template | Estate Planning | Creates a unique version of the service process from a predefined template. |
| Action Launcher Deployment | /FSCRtl/EstatePlanning/Multi-Language | Adds an Omniscript to the action launcher component. |

- **[Assign Permissions for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Estate Planning service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_connect_mulesoft.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create an Integration Definition for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_create_integration_definition.htm&release=264.0.0&type=5)**  
    The Estate Planning service process uses the FSCRtl\_EstatePlanning integration definition. It calls the API to submit the client’s estate planning request in the core banking system. You can use this integration definition, or create your own.
- **[Clone the Omniscript for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Estate Planning service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Estate Planning Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions for submitting an Estate Planning request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Estate Planning Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_incorporate_company_logo.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Estate Planning service process for customer interactions.
- **[Create an Estate Planning Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Estate Planning service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_add_data_attributes.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Estate Planning service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create an Estate Planning Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_create_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Estate Planning Omniscript. If you already have an action launcher deployment, add the Estate Planning Omniscript to it.
- **[Add the Estate Planning Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_add_action_record_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Estate Planning Omniscript, add the Estate Planning action launcher component to the account page layout.
- **[Configure State and Country or Territory Picklists for the Estate Planning Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_configure_state_country_picklists.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country or Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.