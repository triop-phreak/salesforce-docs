---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acbd2309494e799323de1c14c0b159129b5405b04f1c6bda41eca9c350cfc592
title: Create an Integration Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_integration_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a045a856cb270876c8f223b6974c68119887fe680512ad8cf6d75634393b5a50
description: To connect Salesforce with an external system, create integration definitions. APIs work with the integration definitions to perform operations in both Salesforce and the external system. You can create Apex, External Services, or Standard integration definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Integration Definition

To connect Salesforce with an external system, create integration definitions. APIs work with the integration definitions to perform operations in both Salesforce and the external system. You can create Apex, External Services, or Standard integration definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d394e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d394e69 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d394e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before your begin:

- Turn on the OmniStudio Metadata setting.
- Turn off the OmniStudio Managed Package Runtime setting.
- Implement the [Service Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_service_integration_provider_interface.htm&type=5&language=en_US) or the [Process Integration Provider Interface](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_process_integration_provider_interface.htm&type=5&language=en_US) based on your requirement.

You can define an integration definition with various external endpoints and for different use cases and then use the integration definition in a larger process orchestration. For example, you can use an integration definition in an invocable action within a Salesforce Flow or from an integration procedure in an OmniScript or FlexCard. You can also use integration definitions with Lightning Web Components.

1. In Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. From the **Type** list, select the integration type.
    
    Apex Defined: This approach gives you greater control over the API call out. The endpoint configuration and the input and output processors are handled in an Apex class.
    
    External Services Defined: A low-code, declarative approach to connect Salesforce with an external endpoint. You can define the input processor that prepares the input to the external service and the output processor to handle the response from the external service. The input and output processors are integration procedures.
    
    Standard: This approach offers a no-code, declarative way to connect Salesforce with an external endpoint by using the prebuilt components. You can't customize these components by adding custom logic, but you can configure them by adding values. In a Standard integration, the endpoint, as well as the input and output configurations, are managed directly within the integration definition.
4. Enter the integration definition name, developer name, and description.
    
    ![Consumption framework integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_integration_definition.png)
5. Click **Next**.
6. If you're using the Apex Defined integration type, enter this information:
    1. Search for the Apex class that you want to use to connect to an external endpoint.
    2. Provide values to the attributes in the Apex class.
        
        The Attribute Name and Attribute Value fields are autopopulated. To point to a different named credential, enter an attribute name and attribute value.
    3. Click **Save**.
        
        ![Integration definition apex class](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_apex_id.png)
7. If you're using the External Services Defined integration type, enter this information:
    1. Search for the registered external service that you want to use to connect to an external API.
    2. For the Input Processor, select the integration procedure that you want to use to format the input for the selected external service.
    3. For the Output Processor, select the integration procedure that you want to use to handle the response from the external service.
    4. Click **Save**.
        
        ![Integration definition external services](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_external_services_id.png)
8. If you're using the Standard integration type, enter this information:
    1. Search for the Standard Provider that you want to use to connect to an external endpoint.
    2. Provide values for the attributes of the Standard Provider.
        
        The attribute names are autopopulated. You can't modify the attribute names.
    3. Click **Save**.
        
        ![Integration definition standard provider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/consumption_framework_standard_integration.png)
9. Activate the definition.
    
    From the integration definition’s quick action menu, click **Activate**.
    
    ![Activating an Integration Defintion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_consumption_framework-264-0-0-production-enus/1e44e244-336f-4ed7-a45e-28b7f456f422/data_consumption_framework/images/integration_definitions_activation.png)
10. Save and activate the integration definition.