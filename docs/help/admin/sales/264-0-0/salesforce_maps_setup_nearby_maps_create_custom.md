---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2e611a0627d3d3240d115899d98cc615694685e6b56cccd93e72b28bbbb08a8
title: Create Custom Nearby Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_nearby_maps_create_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_nearby_maps_create_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f423550498a93d3cba712433a2c3e6d7e497b57ef572ee21fe028e9e2e5f989c
description: Customize nearby maps to show the records or filtered layers that you want to appear in Salesforce records and on sites when you add a Salesforce Maps component to page and site layouts.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create Custom Nearby Maps

Customize nearby maps to show the records or filtered layers that you want to appear in Salesforce records and on sites when you add a Salesforce Maps component to page and site layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2655e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2655e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2655e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. Select **Nearby Map**, and then click **Create New**.
4. Name your map, and then select what you want the map to show.
    
    ![Options to show maps on records or records on the home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_nearby_maps_select_type.png)
    
    For example, to show:
    
    - Other records within close proximity to the record you’re working on, select **This Record and Nearby**.
    - A predefined, filtered layer, select **Global (filtered)**.
5. Customize your map, and then save your changes.