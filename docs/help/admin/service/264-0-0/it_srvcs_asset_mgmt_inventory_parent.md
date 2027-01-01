---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f872bdfe98ae53684ed2f1e456b94daa6b6691529680be24e380fd9ae630732
title: Manage IT Hardware Inventory Locations and Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_inventory_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_inventory_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 458ce7cae486ab900177f864b2e95723e8d700f970fd8c2d556b2cc0c789f70e
description: Configure stockrooms or storage sites as inventory locations to track devices and status-driven quantity rollups. Reserve assets for upcoming requests with soft reservations to prevent double-booking before picking physical devices. Track real-time state changes directly on an asset timeline. Establish event-driven, bidirectional synchronization to align records with your Configuration Management Database (CMDB).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Manage IT Hardware Inventory Locations and Rollups

Configure stockrooms or storage sites as inventory locations to track devices and status-driven quantity rollups. Reserve assets for upcoming requests with soft reservations to prevent double-booking before picking physical devices. Track real-time state changes directly on an asset timeline. Establish event-driven, bidirectional synchronization to align records with your Configuration Management Database (CMDB).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

- **[Location Usage Types](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_location_types.htm&release=264.0.0&type=5)**  
    Manage IT Hardware Asset Management inventory models seamlessly within a single Salesforce org. Defining the inventory model at the location level makes sure you use consistent logic for all workspace items.
- **[Asset Status Mapping](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_status_map_prnt.htm&release=264.0.0&type=5)**  
    Map dynamic asset statuses to product item quantity fields to automatically update inventory counts when an asset changes status.
- **[Asset Activity](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_activity_parent.htm&release=264.0.0&type=5)**  
    Track lifecycle events for hardware assets by using a core transactional logging entity. When you configure asset-based tracking at storage locations, the system records state changes and quantity updates automatically. Add the custom timeline to Lightning record pages so that admins and IT reps can quickly view chronological asset history. Review record modifications, status adjustments, and initiating users at a glance.
- **[Soft Reservations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_soft_rsrvtns_prnt.htm&release=264.0.0&type=5)**  
    Secure inventory for specific demand sources before picking physical devices. Configure soft reservations to track planned usage and decrease available counts in real time.
- **[Asset and Configuration Item Synchronization](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_ci_sync.htm&release=264.0.0&type=5)**  
    Keep IT hardware asset and configuration item (CI) records aligned so your IT reps work with accurate inventory data. Map fields and designate a source of truth for each one. Built-in loop prevention stops repeating updates, and the sync log helps you troubleshoot errors.