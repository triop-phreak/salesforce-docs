---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 679db876fab444a896d064e0eae08cf83222fb11fd7bb1107e50812381cd34a3
title: Streamline Updating Client Addresses Using Service Process Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_processes_address_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ae2299df373e5a2d00d31e11dfde2f9a6619dba8bfe24d8ca948dd57680ea1
description: Let your users quickly update client addresses using the Address Update Service Process. Use the Service Process Studio to configure the Address Update service process to give your users an easy-to-follow process for updating client addresses.
products:
  - Financial Services
release: "264"
---
# Streamline Updating Client Addresses Using Service Process Studio

Let your users quickly update client addresses using the Address Update Service Process. Use the Service Process Studio to configure the Address Update service process to give your users an easy-to-follow process for updating client addresses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Financial Services Cloud managed package must be installed in Salesforce before you can complete these steps.

- **[Assign Address Update Service Process Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_user_permissions.htm&release=264.0.0&type=5)**  
    To configure the Address Update Service Process, assign permissions.
- **[Connect to MuleSoft and Create a Named Credential for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_named_credential.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create an Integration Definition for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_integration_definition.htm&release=264.0.0&type=5)**  
    The Address Update Service Process uses address\_update\_integration\_definition integration definition. It calls the API to update the client’s address and the financial accounts in the core banking system. You can use this integration definition, or create your own.
- **[Clone and Activate the Address Update Service Process Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Clone and activate the FSCAddressUpdate/CreateRequest OmniScript. This OmniScript gives your users a guided path for completing the address update request intake process of the address update service process. Use the OmniScript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Address Update Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Use the Address Update Salesforce Flow Orchestration to show your users step-by-step instructions to submit an address update for a client. You can customize the flow to meet your business needs.
- **[Add the Case Details Component to Show Address Update Service Process Data](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_add_case_details_component.htm&release=264.0.0&type=5)**  
    To show your service representatives all the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.
- **[Create an Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_service_process.htm&release=264.0.0&type=5)**  
    Create a unique version of the Address Update service process and enter the details.
- **[Add Data Attributes to Store Address Update Data](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_data_attributes.htm&release=264.0.0&type=5)**  
    Optionally, create data attributes to store information from a client. The Address Update service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Update the Address Update Salesforce Flow for Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_update_flow.htm&release=264.0.0&type=5)**  
    To trigger the Address Update Salesforce flow only for updates in response to Service Catalog Requests, connect the SvcCatalogItemDefinitionID field to your Address Update service process. Update the Start element in the cloned Address Update Salesforce flow and add your Address Update service process API name. When a case is created, a Service Catalog Request is created.
- **[Update the Address Update OmniScript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_update_omniscript.htm&release=264.0.0&type=5)**  
    Update the name of the Service Process in the cloned version of the FSCAddressUpdate/CreateRequest OmniScript to your Service Process Definition API Name.
- **[Create Document Types for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_document_types.htm&release=264.0.0&type=5)**  
    Set up document types that let your users select a supporting documentation type that confirms the client’s new address.
- **[Create a Decision Matrix Set](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_decision_matrix.htm&release=264.0.0&type=5)**  
    Create a decision matrix and add your address update service process name and document types. The Address Update Service process uses the Business Rules Engine to create rules using decision matrices and expression sets to show a list of valid document types that a user can select. Document types are a list of supporting documentation that a user can request from a client to validate the client’s new address.
- **[Create an Expression Set for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_expression_set.htm&release=264.0.0&type=5)**  
    Create an expression set to read the values in the decision matrix and populate the values in the document type.
- **[Configure State and Country Picklists for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_state_and_country_territory_picklists_for_address_update_service_process.htm&release=264.0.0&type=5)**  
    Choose which states and countries are available in the address update request form for your users when they capture service process requests for updating client addresses.
- **[Create Address Update Action](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_create_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Address Update OmniScript. If you have an existing action launcher deployment, add the Address Update OmniScript to it.
- **[Customize the Page Layouts With Source System ID](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_source_system.htm&release=264.0.0&type=5)**  
    Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.
- **[Add the Address Update Action to the Person Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_add_action_person_account.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Address Update OmniScript, add the Address Update action launcher component to the person account page layout.
- **[Activate the Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_activate.htm&release=264.0.0&type=5)**  
    Confirm the OmniScript, Integration Definition, and Salesforce Flow and activate the Address Update service process.
- **[Configure the Address Update OmniScript](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_omniscript_components.htm&release=264.0.0&type=5)**  
    To customize the address update request flow, edit the steps of the Change Address OmniScript.
- **[Required OmniScript Components for Address Update Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_components.htm&release=264.0.0&type=5)**  
    Check that the required components are in place in Salesforce to support Address Update Service Process. The Address Update OmniScript calls the following Integration Procedures, Omnistudio Data Mappers, FlexCards, LWCs (Lightning Web Components), and Apex classes.