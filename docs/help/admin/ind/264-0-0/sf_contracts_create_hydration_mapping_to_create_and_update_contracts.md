---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68c18455e5befbb8f0ab4beac3327d49ee1c1ed3e31a48ba26e7c98cbfd812e
title: Create Hydration Mapping to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_hydration_mapping_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_hydration_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0dff3d94aae63d852700618025f39c3e148a26708c189eede5aba66681b910
description: Data is first fetched from objects through hydration mapping and then temporarily stored in the cache. Within the node, separate structures such as contract cache and sales contract line cache store relevant data such as attribute name, type, and data type.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Hydration Mapping to Create and Update Contracts

Data is first fetched from objects through hydration mapping and then temporarily stored in the cache. Within the node, separate structures such as contract cache and sales contract line cache store relevant data such as attribute name, type, and data type.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60206e54">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60206e56">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d60206e54 ">To create hydration mapping:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60206e56 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

After you create your context definition, search for objects and click the node and attribute icons that you want to connect to the object fields to start mapping.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Select the context definition that you want to add a mapping to.
3. On the Context Definition Details page, go to the Map Data tab.
4. Click **Add Mapping**.
5. Specify the mapping details for hydration mapping.
    1. Give your mapping a name.
        
        For example, AssestToCntrlHydrationMapping.
    2. Provide a description. Enter additional details about the context mapping, if necessary.
    3. To enable the method to satisfy the ContractCache conditions: the IsAssociatedWithClm flag is selected, and the contract status is set to draft, select **Automatic Salesforce object mapping**.
    4. To set this mapping as your default mapping, select **Mark as Default**.
        
        At least one hydration mapping must be set as default under each context definition.
    5. Click **Next**.
6. To determine the mapping type, select **Hydration** and **Translation** as mapping intent.
7. To begin mapping, click **Map**.
    
    You’re directed to Context Mapping’s builder page to begin mapping your nodes and attributes.
8. To continue mapping, refer to the steps in the Add Context Mapping topic.
    
    After you define your context definition, its structure, and its mapping, activate it. Salesforce Contracts can now use the context definition to perform application processes with improved performance.

**See Also**

[Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US)

[Activate Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US)