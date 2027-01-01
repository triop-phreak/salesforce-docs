---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80d86552ff2998fcfc61352b550b41e0958bbae0855dcaaf5864e1d3aa55530a
title: Remove a Location from a Location Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_remove_a_location_from_a_location_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_remove_a_location_from_a_location_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6d57a045cf480f29fc12c5deed25e4661243c16c15429d0390a36c5cf00637
description: Use the Omnichannel Inventory Console to remove a location from a group when you no longer want to include it in the group’s aggregate inventory availability counts.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Remove a Location from a Location Group

Use the Omnichannel Inventory Console to remove a location from a group when you no longer want to include it in the group’s aggregate inventory availability counts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4848e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4848e57 ">To remove a location from a location group.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4848e57 ">Edit on Location Group Assignments</td>

          </tr>
        </tbody>
      </table>

1. From the Navigation bar, open the Location Groups list view page.
2. Select the location group name from the list to open the location group.
3. On the Related tab, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/inv_arrow.png) on the row that contains the location you want to remove from the location group.
4. Select **Delete**.
5. Click **Delete**.
6. Commit your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t upload inventory availability data while committed changes are pending. Before uploading availability data, verify that no location group changes are in progress by checking the async operation logs.

#### See Also

- [Assign a Location to a Location Group](https://help.salesforce.com/s/articleView?id=commerce.inv_assign_a_location_to_a_location_group.htm&release=264.0.0&type=5 "Use the Omnichannel Inventory Console to assign a location to a location group to aggregate inventory availability across multiple fulfillment locations.")
- [Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5 "Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.")