---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d9aca85a303328971736ecaebaae9c11916793b17e6255678df97143d918334
title: Enable Orders Without Price Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_order_enable_without_pricebooks.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_without_pricebooks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b369a794d0d41431f9d48b3dc8fca88d2c4398aad79a090ceebe757eddeb968c
description: To let your sales teams use orders in Salesforce while managing products and price books in an external platform, enable orders without price books.
products:
  - Sales Cloud
release: "264"
---
# Enable Orders Without Price Books

To let your sales teams use orders in Salesforce while managing products and price books in an external platform, enable orders without price books.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">B2B Commerce, B2B Commerce Starter, B2B Commerce Growth, B2B Commerce Plus, Salesforce Order Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64295e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64295e60 ">To modify order settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64295e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To enable orders without price books, your org requires a B2B license or a Salesforce Order Management license.

When this setting is active, developers can create orders without a value for the Price Book field. The order accepts only order items without price book entries. The order’s Add Products button and Edit Products button are hidden.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important When implementing Salesforce Order Management, decide whether to enable this feature before going live.

1. From Setup, in the Quick Find box, enter Order Settings, and then select **Order Settings**.
2. Select **Enable Optional Price Books for Orders** and save your changes.

Orders without price books follow several different guidelines compared to standard orders.

- Orders without price books don’t support reduction orders.
- Order products without price book entries require list prices.
- Orders without price books support only order items without price book entries. Orders with price books support only order items with price book entries.