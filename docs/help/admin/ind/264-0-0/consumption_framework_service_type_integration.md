---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a751b0638edcb19fcb0e182683c825069e9bba716c029bc6da35ec4bcaf6b846
title: Create a Service Type Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_service_type_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_service_type_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 191af824548d286440226fbb24674f3f687f1c733222e64f36deb6a9891037fa
description: Service type integrations enable Salesforce to communicate with your external system while your agent waits.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Service Type Integration

Service type integrations enable Salesforce to communicate with your external system while your agent waits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/images/icon_note.png)

Note Data Consumption Framework for a service type integration doesn’t address governor limits because the framework uses the existing Continuation framework. However, Data Consumption Framework enhances the Continuation framework because you can use an integration definition to connect to your external system. This standard, best-practice pattern makes managing your configuration easier.

1. Set up the provider class and integration response.
    
    The provider class contains the business logic to process the data gathered by your agent and to makes the API call to the external system. The provider class implements the ServiceIntegrationProvider interface and returns IntegrationCalloutResponse. To know more about the available methods, see [Service Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_service_integration_provider_interface.htm&release=264.0.0&type=5 "The ServiceIntegrationProvider interface specifies three methods that you must implement before you create an integration definition.").
2. Enable MuleSoft.
    
    Create a named credential if you are using a third-party middleware instead of MuleSoft and aren’t utilizing Mulesoft Direct for deploying Mulesoft integration apps. The named credential configures the endpoint details in Salesforce.
3. Create an integration definition.
    
    The integration definition maps the named credential to the provider class. The configuration is retrieved by Data Consumption Framework and passed into the provider class.
    
    Note the integration definition name. You enter the name in the IntegrationDefinition field in the integration procedure.
4. Create an integration procedure.
    
    1. For Remote Class, enter industriesintegrationfwk.IntegrationHandler.
    2. For IntegrationDefinition, enter the name of your Integration Definition.
    
    ![Remote Class and Developer Name Fields in the Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_integration_procedure.png)
    
    The integration procedure is a configuration that’s passed into the provider class. The integration procedure maps the named credential to the class. Integration procedures read and write data from external systems. You can use Lightning Web Components instead of integration procedures.

- **[Service Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_service_integration_provider_interface.htm&release=264.0.0&type=5)**  
    The `ServiceIntegrationProvider` interface specifies three methods that you must implement before you create an integration definition.

#### See Also

- [Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&release=264.0.0&type=5 "To use MuleSoft as the middleware layer, turn on MuleSoft Integration and create named credentials.")
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&release=264.0.0&type=5 "To connect Salesforce with an external system, create integration definitions. APIs work with the integration definitions to perform operations in both Salesforce and the external system. You can create Apex, External Services, or Standard integration definitions.")
- [Create an Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US)