---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 399e9a7920a99278baf089e8acbd4f167af3da49ff7a533bcb3809e845011925
title: "Example: Migrate a Service Process to the Unified Catalog"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_migration_uc_ex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_migration_uc_ex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cf9cec5e257af21ad97481695ed6907a738ec7fb46b7da88e8ba82d445f4ed6
description: Simplify how you manage intake requests by converting your service process definitions in Service Process Studio into standard product records. Manage all your product and service offerings together in one place.
products:
  - Financial Services
release: "264"
---
# Example: Migrate a Service Process to the Unified Catalog

Simplify how you manage intake requests by converting your service process definitions in Service Process Studio into standard product records. Manage all your product and service offerings together in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

Before you begin, make sure that you have an active Stop Check payment service process originally created in Service Process Studio.

This task uses the Stop Check Payment service process as an example to demonstrate the migration steps. In this scenario, the original service process definition contains three attributes, such as Check Number, Check Date, and Amount, with their corresponding API names as Check\_Number, Check\_Date, and Amount. Follow these steps to migrate this specific process, and adapt the logic to migrate your own service processes.

1. Create the service in the Unified Catalog.
    
    Unified Catalog uses Product2 records to define services. Create this record to generate a unique product ID for the service.
    
    1. From the App Launcher, find and select **Unified Catalog**.
    2. On the Home page, click **New** and select **Service Process**.
    3. For name, enter Stop Check Payment, and fill out the remaining fields.
    4. Save your changes.
2. In the service designer on the Unified Catalog, perform these actions.
    1. Click **Next**.
    2. In the Attributes step, recreate the attributes of your original service process definition.
        
        For the Check Number attribute, use Text as the data type. For the Check Date attribute, use Date as the data type. For the Amount attribute, use Number as the data type. See [Configure Process Attributes](https://help.salesforce.com/s/articleView?id=ind.uc_configure_process_attributes_and_products.htm&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Make sure to match the API name of each attribute with the API name in your original Service Process Studio definition to prevent mismatch errors in your intake or fulfillment processes.
    3. In the Intake Form step, attach the intake form and the fulfillment flow that you want to associate with the Stop Check Payment service. See [Design Request Intake Form](https://help.salesforce.com/s/articleView?id=ind.intake_form_service_process.htm&language=en_US).
    4. In the Fulfillment Flow step, add the fulfillment flow that you want to associate with the Stop Check Payment service. See [Configure Request Fulfillment](https://help.salesforce.com/s/articleView?id=ind.uc_configure_request_fulfillment.htm&language=en_US).
    5. Under Advanced Options, in the Integrations step, add the integration definitions that you want to associate with the Stop Check Payment service.
    6. In the browser URL of this new service, copy the record ID, for example 01tDn00000Wxyz.
        
        01tDn00000Wxyz is the product ID for the service.
3. Save your changes and activate the Stop Check Payment service.
4. [Create an Omnistudio Data Mapper Transform](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&language=en_US).
    
    Map your intake form data to the CustomAttributes JSON structure. The Unified Catalog Connect API requires all service-specific data wrapped inside a specific JSON node called CustomAttributes. Your existing Omniscript likely stores data in a flat key-value format, so this transformation is necessary to structure the payload correctly for the API.
    
    ![Create Data Mapper Transform](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_unified_catalog/create_data_mapper_transform.png)
    
    1. In the Data Mapper Transform that you created, go to the Transform tab.
    2. Click **Manage Input/Output Type**.
    3. In the Edit Input JSON field, enter your input JSON.
        
        The Input JSON represents the data exactly as it exists inside your Omniscript right before you submit the service process request.
        
        Here’s a sample input JSON structure for the Stop Check Payment service process:
        
        ```
        
                {
                "Check_Number": "1042",
                "Check_Date": "2026-02-15",
                "Amount": "2500"
                }
               
        ```
    4. In the Edit Expected JSON Output, enter your expected output JSON.
        
        The Expected Output JSON is the payload format that the Unified Catalog Connect API requires.
        
        Here’s a sample expected output JSON structure with CustomAttributes node for the Stop Check Payment service process:
        
        ```
        
                {
                "CustomAttributes": {
                "checkNumber": "1042",
                "checkDate": "2026-02-15",
                "amount": "2500"
                }
                }
               
        ```
    5. Map your Omniscript’s input fields to the corresponding output fields in the CustomAttributes node. See [Map Inputs and Outputs for Transformations](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_data_mappings_46630.htm&language=en_US).
        
        Here’s an example of the mapped input and output fields.
        
        ![Data Attributes Mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_unified_catalog/data_attributes_mapping.png)
5. Create an Omnistudio Integration Procedure.
    
    Configure an Integration Procedure to call the Unified Catalog Connect API and pass your service process data. The original Service Process Studio used the Service Process Connect API to create cases for the service process requests. The Unified Catalog uses a product-driven API called ServiceRequestCaseApiService. This API requires you to pass the productId to link the newly created case to your catalog item. It also requires you to map each specific service attribute as a distinct key-value pair. This guarantees that the Unified Catalog accurately reads your intake data and structures it correctly for the case record. Copy the name of the Integration Procedure for later use.
    
    1. In the Integration Procedure that you created, add a Remote Action step.
    2. Enter serviceprocess.ServiceRequestCaseApiService as the remote class.
    3. Enter callServiceRequestApiToCreateCase as the remote method.
        
        ![Enter remote class and remote IP for the integration procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_unified_catalog/ip_remote_class.png)
    4. Expand the Additional Input, Additional Output, and Failure Response section.
    5. In the Additional Input section, add the productId, svcCatalogItemDefApiName, and inputToRequestPayloadTransformDataMapper keys.
    6. For the productId key, enter the product ID of the service. For example, 01tDn00000Wxyz.
    7. For the svcCatalogItemDefApiName key, enter the name of your service. For example, Stop a Check Payment.
    8. For the inputToRequestPayloadTransformDataMapper key, enter the API name of the Data Mapper Transform that you created.
    9. In the same Additional Input section, add each attribute of the service process as a new key-value pair. For example, set the key to Amount, and the value to map the data from your Omniscript into the Integration Procedure.
        
        Here’s a sample input to the Integration Procedure for the Stop Check Payment service process.
        
        ![Input Payload for the Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_unified_catalog/ip_input_payload.png)
6. Save and activate the Integration Procedure.
7. Update the intake Omniscript of the Stop Check Payment Service Process.
    1. Create a version of your existing Omniscript.
    2. Locate and select the CreateCase step that creates the case for the service process request.
    3. In the Integration Procedure Action Properties, in the Integration Procedure field, add the name of the Integration Procedure that you created.
    4. In the Extra Payload section, add all the attributes of the service process as key-value pairs.
8. Activate the Omniscript.

#### See Also

- [_Salesforce Help:_ Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.service_process_studio.htm&language=en_US)