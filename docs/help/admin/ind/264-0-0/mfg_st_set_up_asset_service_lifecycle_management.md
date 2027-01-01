---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ecff80a5e06ccdee5bcae05fd123f49874912ad3ffc42086931ed6ea51b692e
title: Set Up Asset Service Lifecycle Management in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_asset_service_lifecycle_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24815e163608fb9ad7683d46ce67b5ac458701b1c48dae775f7adb64060faf0f
description: "Asset Service Lifecycle Management gives manufacturers a set of features to service the equipment they sell and to manage the parts inventory that service depends on. There’s no single setup: you turn on Asset Service Lifecycle Management, set up Field Service, and then set up each feature that your service and inventory teams need."
products:
  - Manufacturing
release: "264"
---
# Set Up Asset Service Lifecycle Management in Manufacturing Cloud

Asset Service Lifecycle Management gives manufacturers a set of features to service the equipment they sell and to manage the parts inventory that service depends on. There’s no single setup: you turn on Asset Service Lifecycle Management, set up Field Service, and then set up each feature that your service and inventory teams need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25524e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25524e72 ">To turn on Asset Service Lifecycle Management and Field Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25524e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25524e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25524e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer of commercial HVAC equipment wants its service team to see each unit’s coverage and component hierarchy, quote repair work, run a recall for a faulty compressor, and keep the right spare parts in each warehouse. It sets up Asset Service Lifecycle Management once, then turns on the asset service and inventory features in the order below.

1. Review the editions for Asset Service Lifecycle Management features.
    
    See [Editions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&type=5&language=en_US).
2. Turn on Asset Service Lifecycle Management. From Setup, in the Quick Find box, enter Asset Service Lifecycle Management Settings, and turn it on.
    
    See [Enable Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_enable_aslm.htm&type=5&language=en_US).
3. Turn on Field Service, which most asset service and inventory features require.
    
    See [Enable Field Service](https://help.salesforce.com/s/articleView?id=service.fs_enable.htm&type=5&language=en_US).
    
    See [Set Up Field Service Basics](https://help.salesforce.com/s/articleView?id=service.fs_set_up.htm&type=5&language=en_US).
4. Use Salesforce Go to discover and turn on individual Asset Service Lifecycle Management features.
    
    See [Discover and Set Up Asset Service Lifecycle Management Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.aslm_discover_setup_features_with_sfgo.htm&type=5&language=en_US).
5. Set up the asset service features that your service team needs.
    
    See [Set Up Asset Interactive Hierarchy in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_asset_interactive_hierarchy.htm&type=5&language=en_US).
    
    See [Set Up the Asset Coverage View in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_asset_coverage_view.htm&type=5&language=en_US).
    
    See [Set Up Work Order Estimation in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_work_order_estimation.htm&type=5&language=en_US).
    
    See [Set Up Product Service Campaigns in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_product_service_campaign.htm&type=5&language=en_US).
    
    See [Set Up Advanced Exchange in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_advanced_exchange.htm&type=5&language=en_US).
    
    See [Set Up Depot Repair in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_depot_repair.htm&type=5&language=en_US).
    
    See [Set Up Service Parts Return in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_service_part_return_parent.htm&type=5&language=en_US).
    
    See [Set Up Timesheets and Labor Cost Optimization in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_timesheet.htm&type=5&language=en_US).
6. Set up the inventory features that your inventory and service teams need.
    
    See [Set Up Inventory Search and Transfer in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_search_and_transfer.htm&type=5&language=en_US).
    
    See [Set Up Inventory Batch Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_batch_management.htm&type=5&language=en_US).
    
    See [Set Up Inventory Count in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_count.htm&type=5&language=en_US).
    
    See [Set Up Inventory Replenishment in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_replenishment.htm&type=5&language=en_US).
    
    See [Set Up Inventory Allocation in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_allocation.htm&type=5&language=en_US).

#### See Also

- [Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Asset Service Lifecycle Management Data Models](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&type=5&language=en_US)
- [Manage Asset Service](https://help.salesforce.com/s/articleView?id=ind.mfg_asset_console_parent.htm&type=5&language=en_US)
- [Manage Your Inventory](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_parent.htm&type=5&language=en_US)
- [Set Up Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&type=5&language=en_US)