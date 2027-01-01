---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e4308db1c9b32bd5701427763b62afa2ef1b22537da262e67b3a6e99c4f462
title: Set Up Inventory Batch Management in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_batch_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_batch_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e585a1fe9e46f6b18dfb0290c341d4160080ebb1909afbf1f60ed7aaba74667b
description: Inventory Batch Management tracks inventory by batch for serialized and non-serialized products. Inventory Batch Search lets inventory managers, service managers, and partner users search inventory by batch details across locations.
products:
  - Manufacturing
release: "264"
---
# Set Up Inventory Batch Management in Manufacturing Cloud

Inventory Batch Management tracks inventory by batch for serialized and non-serialized products. Inventory Batch Search lets inventory managers, service managers, and partner users search inventory by batch details across locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93084e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">To turn on Inventory Batch Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">Criteria-Based Search and Filter AND Inventory Search and Transfer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">To set up Inventory Batch Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">Inventory Search and Transfer, Criteria-Based Search and Filter, and Data Pipelines Base User permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">To search inventory by batch:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93084e69 ">Inventory Search and Transfer and Criteria- Based Search and Filter permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A quality team finds a problem with one production batch of seals. The inventory manager searches by batch number, finds every location that holds seals from that batch, and quarantines them.

1. Set up Inventory Search and Transfer.
    
    See [Set Up Inventory Search and Transfer in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_search_and_transfer.htm&type=5&language=en_US).
2. Turn on Inventory Batch Management.
    
    See [Set Up Inventory Batch Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_setup_inventorybatchmanagement.htm&type=5&language=en_US).
3. Assign the permission sets for Inventory Batch Search.
    
    See [Permissions for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_permissions.htm&type=5&language=en_US).
4. Configure the searchable object for batch search.
    
    See [Configure a Searchable Object for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_searchableobject.htm&type=5&language=en_US).
5. Create a search criteria configuration for batch search.
    
    See [Create a Search Criteria Configuration for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_searchcriteria.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Inventory Batch Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchmanagement_parent.htm&type=5&language=en_US)
- [Workflow for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_workflow.htm&type=5&language=en_US)