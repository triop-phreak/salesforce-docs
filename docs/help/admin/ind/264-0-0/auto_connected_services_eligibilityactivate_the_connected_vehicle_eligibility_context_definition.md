---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 996077adb30c0664cfa7364bb6e3a00b91d8a776a7051fe070bf34ed32339b22
title: Create a Connected Vehicle Eligibility Context Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilityactivate_the_connected_vehicle_eligibility_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilityactivate_the_connected_vehicle_eligibility_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 375b1d8d78f00136a7f900dec73a07aa33a4c3649d13fd9dd71fb05909769517
description: Map a context definition’s nodes and attributes to standard or custom objects and their fields. The mapping feeds data into the definition and this data is used by an expression set to evaluate the qualification of service process products. Map the nodes and attributes in the VehicleOwnerAgentContext definition to User and Account objects.
products:
  - Automotive
release: "264"
---
# Create a Connected Vehicle Eligibility Context Mapping

Map a context definition’s nodes and attributes to standard or custom objects and their fields. The mapping feeds data into the definition and this data is used by an expression set to evaluate the qualification of service process products. Map the nodes and attributes in the VehicleOwnerAgentContext definition to User and Account objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139637e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139637e63 ">To create context mappings and activate a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139637e63 ">
              <p>Context Service Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. To open a definition to map the data, select the **VehicleOwnerAgentContext** from the definitions list.
3. Select **Map Data**.
4. Click **Add Mapping**.
    
    The mapping page opens
5. Provide mapping details.
    1. For name, enter VehicleOwnerAgentMapping.
    2. Enter a description.
    3. For Mapping Type, select **Automatic Input Schema mapping** and **Automatic sObject mapping**.
    4. Select **Mark as Default**.
    5. Click **Map**.
6. Map the context definition’s nodes and attributes to sObjects and their fields.
    1. To map the nodes to sObjects, select a node and then select the object.
        
        This mapping forms a connection between the node and the object.
    2. To map attributes to sObject fields, select an attribute and then select the field.
        
        This mapping forms a connection between the attribute and the field.
    3. Don’t manually map the Catalog, Category, and CategoryProduct nodes and their attributes to sObjects and fields. The Context Service
7. Save the mapping.
8. Return to the context definitions list.
9. Activate the VehicleOwnerAgentContext context definition.