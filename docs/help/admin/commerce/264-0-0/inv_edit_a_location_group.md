---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5a2b66006ff6c66b39a45b5289a352c797dcab28a8f5805c30e74bc83f64332
title: Edit a Location Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_edit_a_location_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_edit_a_location_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7685776bc4283f9c7bcc09e35f5ceeeed8352c2912d3eb0ba6a31d2ba818761f
description: Use the Omnichannel Inventory Console to change existing fulfillment location group details.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Edit a Location Group

Use the Omnichannel Inventory Console to change existing fulfillment location group details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6299e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6299e57 ">To edit a location group.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6299e57 ">Edit on Location Groups</td>

          </tr>
        </tbody>
      </table>

1. From the Navigation bar, open the Location Groups list view page.
2. For the location group you want to edit, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/inv_arrow.png) and select **Edit**.
3. Edit the fields on the Edit Location Group page.
4. Save your changes.
5. Commit your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t upload inventory availability data while committed changes are pending. Before uploading availability data, verify that no location group changes are in progress by checking the async operation logs.

#### See Also

- [Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5 "Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.")