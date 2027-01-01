---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6902988a171eda0d9fa8939ad7ba8c70e78ae526173815488b4a64ed8326dbf6
title: Create an Integration Definition for the Order Checkbook Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_integration_definition_for_the_order_checkbook_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_order_checkbook_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1618456a4cef7b4807db89e65d247823679ce2e1a052b2cf2a6f070cefb28bc5
description: The Order Checkbook Service Process uses the fscserviceprocess.OrderCheckbookIntegrationProvider integration definition. It calls the API to submit the client’s checkbook request in the core banking system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Order Checkbook Service Process

The Order Checkbook Service Process uses the `fscserviceprocess.OrderCheckbookIntegrationProvider` integration definition. It calls the API to submit the client’s checkbook request in the core banking system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366983e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366983e41 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366983e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_OrderCheckbook as the name and developer name.
    4. Search for and select the `fscserviceprocess.OrderCheckbookIntegrationProvider` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    6. Save the definition and activate it.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)