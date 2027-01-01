---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f169cb856851195b30b42ecbbb149fadd77d6eb9a572817c0f03babe335f98b
title: Configure Locations for Asset-Based Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_config_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_config_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a522ae7a89873df479532982d3ee650920fe27f57ec8cfa2e6ce1dba7166a26
description: Configure locations for asset-based tracking to manage internal IT assets directly without relying on serialized product models. Defining the inventory model at the location level makes sure you use consistent tracking logic and simplifies transfer workflows.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Locations for Asset-Based Tracking

Configure locations for asset-based tracking to manage internal IT assets directly without relying on serialized product models. Defining the inventory model at the location level makes sure you use consistent tracking logic and simplifies transfer workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106309e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106309e74 ">To configure locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106309e74 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106309e74 ">To create or edit locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106309e74 ">Create and Edit on Locations</td>

          </tr>
        </tbody>
      </table>

Before you set up asset-based tracking, verify that the location contains no product items. The system restricts field modifications after you link inventory records to a location.

1. From **App Launcher**, find and select **IT Hardware Asset Management**.
2. Select **Locations**, and then click **New** or **Edit** an existing location.
3. Enter a location name, and select a location type.
4. Select **Inventory Location**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note This setting is required to turn on the asset based usage type.
5. From the **Serialized Inventory Tracking Method** picklist, select **Asset Based**.
6. Click **Save**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_tip.png)
    
    Tip Select the asset-based model for stockrooms that distribute internal company hardware like employee laptops and mobile phones.

**Considerations for Location Tracking Types**

- **Read-Only Configurations:** After a product item links to a location, tracking configuration fields become read-only to make sure that you maintain data integrity.
- **Product Transfer Requirements:** The system permits transfers only between locations that share identical inventory models. Mismatched location tracking types block the transfer.
- **Consumable Workflows:** Non-serialized products don't use asset-based tracking logic. Lightweight consumables maintain standard inventory behaviors automatically.

#### See Also

- [Location Usage Types](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_location_types.htm&release=264.0.0&type=5 "Manage IT Hardware Asset Management inventory models seamlessly within a single Salesforce org. Defining the inventory model at the location level makes sure you use consistent logic for all workspace items.")
- [Considerations for Location Usage Types](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_location_usage.htm&release=264.0.0&type=5 "Define the inventory model at the location level to maintain consistent logic and prevent data corruption. Review these rules and validations before managing location usage types.")