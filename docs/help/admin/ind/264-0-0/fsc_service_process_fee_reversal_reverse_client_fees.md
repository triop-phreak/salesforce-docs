---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0bdec0c8dbed299bfd7c30b29584aa271d1824ca6fcbd3ee2a6ce4dccb5393
title: Reverse Fees on Client Accounts Using Service Process Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_reverse_client_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_reverse_client_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4235413b54b9c3c8db1fe853793053aa61be784758abd469d9cb9395b7899f0d
description: Use the Service Process Studio to customize the Fee Reversal service process to meet the needs of your business. The guided flow lets you customize the default Fee Reversal service process to give your users a process to submit a request to complete a fee reversal.
products:
  - Financial Services
release: "264"
---
# Reverse Fees on Client Accounts Using Service Process Studio

Use the Service Process Studio to customize the Fee Reversal service process to meet the needs of your business. The guided flow lets you customize the default Fee Reversal service process to give your users a process to submit a request to complete a fee reversal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Financial Services Cloud managed package must be installed in Salesforce before you can complete these steps.

- **[Add the Financial Account Field to the Case Object for Fee Reversals](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_case_object.htm&release=264.0.0&type=5)**  
    To associate the financial account of a customer with the case for a fee reversal service process request, add a field to the Case object.
- **[Assign Fee Reversal Service Process Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_assign_permissions.htm&release=264.0.0&type=5)**  
    To configure the Fee Reversal service process, assign permissions.
- **[Connect to MuleSoft and Create a Named Credential for Fee Reversal Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_connect_mulesoft.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create Integration Definitions for Fee Reversal Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_integration_definition.htm&release=264.0.0&type=5)**  
    The Fee Reversal service process uses two integration definitions, fee\_reversal\_integration\_definition and FSC\_GetTransaction.
- **[Clone and Activate the Fee Reversal Service Process Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_clone_omniscript.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/FeeReversal OmniScript. The OmniScript gives your users a guided path for completing the address update request intake process of the address update service process. Use the OmniScript as it is, or customize it to meet the needs of your business. Create and add a custom label to customize the name that shows in the action launcher.
- **[Clone and Activate the Fee Reversal Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_clone_flow.htm&release=264.0.0&type=5)**  
    Use the Fee Reversal Salesforce Flow Orchestration to show your users step-by-step instructions to submit a fee reversal for a client. You can customize the flow to meet your business needs.
- **[Add the Case Details Component to Show Fee Reversal Service Process Data](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_add_case_details_component.htm&release=264.0.0&type=5)**  
    To show your agents all the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.
- **[Create a Fee Reversal Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_create_process.htm&release=264.0.0&type=5)**  
    Create a unique version of the Fee Reversal service process and enter the details.
- **[Add Data Attributes to Store Fee Reversal Data](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_data_attributes.htm&release=264.0.0&type=5)**  
    Optionally, create data attributes to store information from a client. The Fee Reversal service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Update the Fee Reversal Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_update_flow.htm&release=264.0.0&type=5)**  
    To connect the SvcCatalogItemDefinitionID field to your Fee Reversal service process, update the start element in the cloned Fee Reversal Salesforce Flow. When a case is created, a Service Catalog Request is created. Adding your Fee Reversal service process API name triggers the flow only for fee reversal based on the Service Catalog Requests.
- **[Update the Fee Reversal OmniScript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_update_omniscript.htm&release=264.0.0&type=5)**  
    Update the name of the Service Process in the cloned version of the FSC/FeeReversal OmniScript to your Service Process Definition API Name.
- **[Create Fee Reversal Action](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_create_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Fee Reversal OmniScript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Fee Reversal OmniScript to it.
- **[Add the Action to the Person Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_add_action_person_account.htm&release=264.0.0&type=5)**  
    Add the Fee Reversal action launcher component to the Person Account page layout to give your users quick access to the Fee Reversal OmniScript. Create and add a custom label to customize the name that shows in the action launcher.
- **[Activate the Fee Reversal Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_activate_process.htm&release=264.0.0&type=5)**  
    Confirm the OmniScript, Integration Definition, and Salesforce Flow and activate the Fee Reversal service process.
- **[Configure the Fee Reversal OmniScript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_configure_omniscript.htm&release=264.0.0&type=5)**  
    To customize the fee reversal request flow, edit the steps of the Fee Reversal OmniScript. Open the OmniStudio app, go to the OmniScripts page, expand the FSC/FeeReversal OmniScript, and open the highest version.
- **[Required OmniScript Components for Fee Reversal Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_omniscript_components.htm&release=264.0.0&type=5)**  
    Check that the required components are in place in Salesforce to support the Fee Reversal service process.

#### See Also

- [_Salesforce Help:_ Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.service_process_studio.htm&type=5&language=en_US)