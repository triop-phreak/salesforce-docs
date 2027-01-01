---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53652a662353eae47f7ed1034c1fd08dab9b78f0ea6149fe542b75f4bc5caa4
title: Create Return Orders for Product Service Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_return_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a00cd655ac3fa6ab21f49637c4e00b0cd10e404aa39e0bc1a9885463643da40f
description: Service agents can track and facilitate the recall and return of assets in a product service campaign by creating return orders. Return orders outline the reason for the return of assets, and the source and the destination of the return shipment. You can capture how customers are reimbursed for the returned asset, the processing plan for the assets after they’re returned, and other key details. Create a return order for a product service campaign and a return order line item for each asset included in the campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Return Orders for Product Service Campaigns

Service agents can track and facilitate the recall and return of assets in a product service campaign by creating return orders. Return orders outline the reason for the return of assets, and the source and the destination of the return shipment. You can capture how customers are reimbursed for the returned asset, the processing plan for the assets after they’re returned, and other key details. Create a return order for a product service campaign and a return order line item for each asset included in the campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12765e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e78 ">Create return order and return order line items for product service campaigns</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e78 ">
              <p>Read access on Product Service Campaign</p>
              <p>AND</p>
              <p>Read access on Product Service Campaign Item</p>
              <p>AND</p>
              <p>Create access on Return Order</p>
              <p>AND</p>
              <p>Create access on Return Order Line Item</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Product Service Campaigns user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that your admin has added the Return Order related list to the Product Service Campaign page layout and the Return Order Line Item related list to the Product Service Campaign Item page layout.

1. Create a return order for a product service campaign.
    
    1. Open the product service campaign that you want to create a return order for.
    2. On the Related tab of the product service campaign, from the Return Orders related list, click **New**.
    3. Enter the account and the contact for the return order.
    4. Specify the shipping information, including the source location, the destination location, shipment type, and expected arrival date.
    5. Enter a status for the return order.
    6. Enter a description for the return order.
    7. Specify other details, and save your changes.
    
    See [Return Order Fields](https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&type=5&language=en_US).
2. Create a return order line item for a product service campaign item.
    1. Open the product service campaign item that you want to create a return order line item for.
    2. On the Related tab of the product service campaign item, from the Return Orders Line Item related list, click **New**.
    3. Search and select the return order you created.
    4. Search and select the asset related to the product service campaign item.
    5. Select a reason for the asset’s return.
    6. Select a processing plan to indicate the preferred fate of the asset after it’s returned.
    7. Enter the quantity of items that are returned and the quantity unit of measure.
    8. Select the repayment method to indicate the method to reimburse the customer for the asset return.
    9. Specify the shipping information, including the source and destination location.
    10. Specify other details, and save your changes.