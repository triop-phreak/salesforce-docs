---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5df97ba4fcd788282aad0dd63370137af8289fa18cd7c9a166bf1157c233c80e
title: View Commit Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_view_async_operations_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_view_async_operations_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f7b9c0bb99b55deea24ce7814f1c6a4b51d0d2bdb5a4c2848513a4c8a55602
description: Async Operation logs store information about each batch of changes that you commit to the Omnichannel Inventory service. Use the logs in the Omnichannel Inventory Console to view details about committed changes and to troubleshoot issues with failed commits.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# View Commit Status

Async Operation logs store information about each batch of changes that you commit to the Omnichannel Inventory service. Use the logs in the Omnichannel Inventory Console to view details about committed changes and to troubleshoot issues with failed commits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7002e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7002e57 ">To view Async Operation logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7002e57 ">Read on Async Operation Logs</td>

          </tr>
        </tbody>
      </table>

1. From the Navigation bar, open the Home page.
2. On the Location Management tab, in the Location Management Changes section, click **View All**.
3. In the Async Operation Logs list, select an async operation number, and open the corresponding log to view details.
4. To update the commit status, refresh the Home page, click **View All** again on the Location Management tab, and open the log.
    
    Refreshing the log detail page doesn’t update the status.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t upload inventory availability data while committed changes are pending. Before uploading availability data, verify that no location group changes are in progress by checking the async operation logs.

#### See Also

- [Locations and Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_locations_and_location_groups.htm&release=264.0.0&type=5 "Omnichannel Inventory aggregates inventory availability information across locations and location groups. Use the Omnichannel Inventory Console to add, edit, and delete locations, location groups, and location group assignments. Search, sort, and filter data in the list views, or customize the list views to show only the records or data that you want.")