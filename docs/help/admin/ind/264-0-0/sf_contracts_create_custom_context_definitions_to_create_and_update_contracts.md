---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44da77b9a861baac0520c9ec19bad53c6a2fe3ff470fd1d1425272da18d38760
title: Create Custom Context Definitions to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_custom_context_definitions_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_custom_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e47e89db32ff4836f12f56a696264cec83a4fd593f7d1cbcf37d555e25131327
description: "Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags. To create and update contracts, the Contract admin must ensure that the parent node has these required attributes configured: Account, IsAssociatedWithClm, Status, and the custom source field ID, and that the child node has the ContractId configured."
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Custom Context Definitions to Create and Update Contracts

Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags. To create and update contracts, the Contract admin must ensure that the parent node has these required attributes configured: Account, IsAssociatedWithClm, Status, and the custom source field ID, and that the child node has the ContractId configured.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14594e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14594e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d14594e82 ">To create custom context definitions:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d14594e85 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create Context Definitions.
    
    Follow the steps in the create context definitions topic.
2. Add three mandatory attributes to the parent node by choosing an input type, the data type, and value if you have a key-value pair.
    1. Click **Add Attributes**.
    2. Specify these attribute details.
        
        - Attribute Name: Status, Type: OUTPUT, Data Type: Picklist
        - Attribute Name: IsAssociatedWithClm, Type: OUTPUT, Data Type: Boolean
        - Attribute Name: <source field ID>, Type: OUTPUT, Data Type: String
        
        For example, SourceAssetId. It isn't mandatory to add the word 'source" as a prefix to the custom field. The custom field name must match the Contract, Contract Use Case Mapping, and Context Definition Mapping node structure.
3. Add the contract ID attribute to the child node by choosing an input type, the data type, and value if you have a key-value pair.
    1. Click **Add Attributes**.
    2. Specify these attribute details.
        
        - Attribute Name: ContractId
        - Type: INPUT OUTPUT
        - Data Type: String

**See Also**

[Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US)

[Create Custom Source Field For Contract Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_custom_source_field_for_contract_object.htm&language=en_US)

[View 'Is Associated With CLM'](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_is_associated_with_clm.htm&language=en_US)