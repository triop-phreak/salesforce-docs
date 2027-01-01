---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1070244372d604473f41307c5240b9032c91e49bfe5abcc69174554e0cbccf7
title: Delete a Location Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_delete_a_location_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_delete_a_location_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b96263bd3304512cf39f1f5c9cc3e251a5d01ba51044bcfa46557814f0612a1d
description: Use the Omnichannel Inventory Console to delete a location group if you no longer use the location group to aggregate inventory availability. When you delete a location or location group, its inventory reservations are also deleted.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Delete a Location Group

Use the Omnichannel Inventory Console to delete a location group if you no longer use the location group to aggregate inventory availability. When you delete a location or location group, its inventory reservations are also deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9566e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9566e57 ">To delete a location group.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9566e57 ">Delete on Location Groups</td>

          </tr>
        </tbody>
      </table>

1. From the Navigation bar, open the Location Groups list view page.
2. For the location group that you want to remove, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/inv_arrow.png) and select **Delete**.
3. Click **Delete**.
4. Commit your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t upload inventory availability data while committed changes are pending. Before uploading availability data, verify that no location group changes are in progress by checking the async operation logs.

#### See Also

- [Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5 "Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.")