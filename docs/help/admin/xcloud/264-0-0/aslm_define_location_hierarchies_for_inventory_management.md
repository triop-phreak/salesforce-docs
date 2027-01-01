---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61ab95d80fede5ef8b23e692f813c6ff11dd2e8032fd4e18e8355e8f793411a
title: Define Location Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_define_location_hierarchies_for_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_location_hierarchies_for_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca73e258a7fd0c0fab256844eb490e7e54022cca33cd328fdb20ccef2193d227
description: Organize your inventory facilities by defining parent-child relationships between locations. By defining a location hierarchy, you can group sub-locations such as aisles, shelves, or rooms under a single parent warehouse or service center. This structure allows inventory managers to create comprehensive inventory count plans for an entire facility at once, reducing the administrative effort of managing hundreds of individual sub-locations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Location Hierarchy

Organize your inventory facilities by defining parent-child relationships between locations. By defining a location hierarchy, you can group sub-locations such as aisles, shelves, or rooms under a single parent warehouse or service center. This structure allows inventory managers to create comprehensive inventory count plans for an entire facility at once, reducing the administrative effort of managing hundreds of individual sub-locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16426e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16426e67 ">To create and edit locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16426e67 ">System Administrator permission set</td>

          </tr>
        </tbody>
      </table>

To build a hierarchy, you must assign a parent to your sub-locations.

1. From the App Launcher, find and select **Locations**.
2. Create the Parent Location:
    1. Click **New**. Enter a name (e.g., Innsbruck Warehouse).
    2. Select a **Location Type** (e.g., Warehouse).
    3. Select the Inventory Location checkbox. Only locations with this option enabled can be included in inventory count plans.
    4. Save your changes.
3. Define Child Locations:
    1. Select an existing sub-location or click **New** to create one (e.g., Loading Dock).
    2. In the Parent Location field, search for and select the parent record you created in Step 2 (e.g., Innsbruck Warehouse).
    3. Save your changes.
4. Repeat Step 3 for all aisles or rooms that belong to the parent facility.
    
    You can add product items to only active plans.

Once location hierarchy is created, these relationships are automatically recognized when creating an Inventory Count Plan.