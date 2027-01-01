---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a57cce845adddfa0620e6fa39d3a0d185d0704ba82e806ff6009636a0b090519
title: Set Up Inventory Search and Transfer in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_search_and_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_search_and_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66bccfe907948a37846f7e595040599b16b5f41d40b6236c6527da46923731f6
description: Inventory Search and Transfer gives inventory managers and service managers a search experience, built on Criteria-Based Search and Filter, to find serialized and non-serialized products across locations and transfer them to fulfill demand.
products:
  - Manufacturing
release: "264"
---
# Set Up Inventory Search and Transfer in Manufacturing Cloud

Inventory Search and Transfer gives inventory managers and service managers a search experience, built on Criteria-Based Search and Filter, to find serialized and non-serialized products across locations and transfer them to fulfill demand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39378e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">To set up Inventory Search and Transfer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">Inventory Search and Transfer, Criteria-Based Search and Filter, and Data Pipelines Base User permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">To search and transfer inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">Inventory Search and Transfer and Criteria- Based Search and Filter permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">For partner users to search inventory in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e72 ">Inventory Search for Experience Cloud and Criteria-Based Search and Filter for Experience Cloud permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A service manager needs a replacement gearbox for an urgent repair. They search inventory across all warehouses, find one at a nearby depot, and transfer it to the technician’s location.

1. Review the inventory data model and the permissions for each persona, and assign the permission sets.
    
    See [Inventory Search and Transfer Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_data_model.htm&type=5&language=en_US).
    
    See [Permissions for Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_permissions.htm&type=5&language=en_US).
2. Turn on the inventory operation settings.
    
    See [Enable Inventory Operation Settings](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_enable_inventory_operation_settings.htm&type=5&language=en_US).
3. Turn on Criteria-Based Search and Filter.
    
    See [Enable Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&type=5&language=en_US).
4. Configure the searchable object, and the data processing engine definition that keeps it up to date.
    
    See [Configure Your Searchable Object](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_searchableobject.htm&type=5&language=en_US).
5. Configure the Product Transfer action.
    
    See [Configure the Product Transfer Action](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_transferaction.htm&type=5&language=en_US).
6. Configure the search experience.
    
    See [Configure Your Search Experience](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_searchcriteria.htm&type=5&language=en_US).

- **[Inventory Search Experience Setup for Manufacturers (Example)](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_set_up.htm&release=264.0.0&type=5)**  
    Build a search experience to help inventory managers and service managers at manufacturing companies get visibility into their inventory stock. You can control how users can search inventory units, how results appear, and how users can act upon search results. Set up the search by configuring Product Inventory Searchable Field as the searchable object that consolidates searchable inventory data. Configure the search query criteria and define actions that can be taken on the search results.

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_parent.htm&type=5&language=en_US)
- [Inventory Search and Transfer Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_workflow.htm&type=5&language=en_US)
- [Inventory Search Example](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_set_up.htm&type=5&language=en_US)