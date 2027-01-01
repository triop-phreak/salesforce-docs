---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efe6d34ff2c305b4691394a5c9abdb67b1c7d261408fe175b8f2e3c47256b93e
title: Configure Context Use Case Mapping to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_context_use_case_mapping_for_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_use_case_mapping_for_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fda41cb3b2fd8ca040cc1a15ed77e00a0ca5ab4ae0dda52400c3a1bf7b9625f
description: Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts. It specifies the definition and mapping to be consumed to create and update contracts from any object.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Context Use Case Mapping to Create and Update Contracts

Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts. It specifies the definition and mapping to be consumed to create and update contracts from any object.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Contract admins can further customize context definitions tailored to specific use cases to create and update contracts from objects. For example, you can define a specific combination to create a contract from the Asset object. The combination includes the record type, source object field for Asset in Contract, contract context definition, hydration and persistence mapping type, and mapping name. The use case type is always Create Contract or Update Contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43973e57">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43973e59">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43973e57 ">To create a persistence mapping:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43973e59 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

**Important**: For the Create Contract and Update Contract actions to work seamlessly, ensure consistency in the usage of target object custom field name.

- To map the object fields with the Contract fields, the custom field name must be a valid custom field name in the Contract object.
- To configure the context definition, use the API name of the same custom field to add an attribute to the node structure.
- Map the custom field in the persistence mapping. When the Mapping Type is set to Persistence, the defined Target Object Custom Field Name is used to persist the data from the cache to the Contract object. This field isn’t applicable to hydration mapping.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note In Summer ‘24, you can use only the predefined Create Contract or Update Contract use case type.

1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **Context Use Case Mapping**.
2. Click **New**.
3. Enter these details:
    1. Reference Object Name: Enter the reference object name.
    2. Reference Object Record Type: Select a reference object record type.
    3. Target Object Name: Enter **Contract**.
    4. Target Object Record Type: Select a target object reference type.
    5. Target Object Custom Field Name: Enter a valid custom field name that is in the Contract object.
    6. Context Definition Name: Select a context definition name.
    7. Mapping Type: Select **Hydration** or **Persistence**.
    8. Mapping Name: Select a mapping name.
    9. Use Case Type: Select **Create Contract or Update Contract**.
4. Save your changes.