---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 797806958930f80575c8bcfccc7148ff671085c050387c3c8b5eaa5d873d0cd4
title: Create a Depot Repair Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_depotrepair_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f38907e377348582e31167c850bc897a399fa8af68d346337feb9a74b40578b
description: You can create a depot repair work order for one or more return order line items. For each depot repair work order, specify the work type and priority, assign it to a user or service queue, and select a parent work order if applicable.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Depot Repair Request

You can create a depot repair work order for one or more return order line items. For each depot repair work order, specify the work type and priority, assign it to a user or service queue, and select a parent work order if applicable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26774e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26774e62 ">To create a depot repair work order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26774e62 "><a name="aslm_depotrepair_request__ul_y2y_542_gfc"><!-- --></a>
              <ul id="aslm_depotrepair_request__ul_y2y_542_gfc">
                <li>Service Part Return Management</li>

                <li>Context Service Runtime</li>

                <li>Stage Management User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Use [stage management](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&type=5&language=en_US) to create a stage definition for the depot repair request.

1. From the Navigation bar, open the Return Orders list view page.
2. Select the return order number, and open the corresponding return order record.
3. On the return order record, select the required return order line items for which you want to create a depot repair work order.
4. To create a work order for the selected return order line items, click **Create Work Order**.
5. Select the process type. By default, Depot Repair is selected.
6. Select the work type.
7. To assign this work order, select a user or a service queue. By default, the current user is selected as the owner.
8. Select a parent work order, if applicable.
9. Select the priority of the request.
10. Select a price book for the work order if the return order line item contains a product, product line item, or product record line item.
    
    Ensure that the selected price book includes the products specified in the return order. A price book is not required if the return order line item contains only assets.
11. Click **Save**.

A depot repair work order is created with the associated return order details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note When a work order is created, the return order and its line items are linked at the work order line item level, not directly to the work order.