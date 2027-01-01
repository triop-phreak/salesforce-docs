---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40b00571ed6c7d4adc856159fa6f1a3e6fe58f60fd7b03d65140684189d0a53a
title: Create a Process Type Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_process_type_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_process_type_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58e2db1d05ad941f118d17c5989750eb6485d0d1220b7ee428217c610e683f48
description: A Process type integration runs a Salesforce Flow that’s initiated by an agent and can be completed while the agent performs other tasks.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Process Type Integration

A Process type integration runs a Salesforce Flow that’s initiated by an agent and can be completed while the agent performs other tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/images/icon_note.png)

Note For a process type flow integration, the Data Consumption Framework uses platform events to address governor limits, providing scalability to handle large numbers of simultaneous users and calls.

1. Set up the provider class and integration response.
    
    The provider class contains the business logic for processing the intake data gathered by the agent and for making the API callout to the external system. The provider class implements the ProcessIntegrationProvider interface and returns IntegrationCalloutResponse. To know more about the available methods, see [Process Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_process_integration_provider_interface.htm&release=264.0.0&type=5 "The ProcessIntegrationProvider interface specifies two methods that you must implement before you create an integration definition.").
2. Enable MuleSoft and create a named credential.
    
    The named credential configures the endpoint details in Salesforce. You can use your own middleware instead of MuleSoft.
3. Create an integration definition.
    
    The integration definition maps the named credential to the provider class. The configuration is retrieved by the Data Consumption Framework and passed into the provider class.
4. Create a Salesforce Flow.
    1. If your flow calls the API, use the Make Async Apex Call action to call the provider and listen for the AsyncRequestResponseEvent platform event.
        
        ![Flow Builder Data Consumption Framework](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_flow.png)
    2. If your flow calls the API, use the Make Async Apex Call action.
        
        ![Configure the flow action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_flow_action.png)
    3. Listen for the AsyncRequestResponseEvent platform event.
        
        ![Configure the flow pause](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_pause.png)

- **[Process Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_process_integration_provider_interface.htm&release=264.0.0&type=5)**  
    The `ProcessIntegrationProvider` interface specifies two methods that you must implement before you create an integration definition.

#### See Also

- [Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&release=264.0.0&type=5 "To use MuleSoft as the middleware layer, turn on MuleSoft Integration and create named credentials.")
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&release=264.0.0&type=5 "To connect Salesforce with an external system, create integration definitions. APIs work with the integration definitions to perform operations in both Salesforce and the external system. You can create Apex, External Services, or Standard integration definitions.")
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)