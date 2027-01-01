---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c6873129f90cbca7dacc4c7b1a97f47a127216cea27c93de30ea5d565568d9a
title: Create an Order from a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_orders_from_a_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders_from_a_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051530d1acb258cad9e8aacd9c5a3e546526fd7b83aef38319fbbfeb20c2971b
description: Convert an accepted quote into an order with one click to synchronize product, quantity, pricing, and tax data. By using this process, the order record automatically inherits these details directly from the quote record.
products:
  - Revenue Cloud
release: "264"
---
# Create an Order from a Quote

Convert an accepted quote into an order with one click to synchronize product, quantity, pricing, and tax data. By using this process, the order record automatically inherits these details directly from the quote record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248425e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248425e69 ">To create orders from quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248425e69 ">Create Orders from Quotes</td>

          </tr>
        </tbody>
      </table>

The order record copies product, quantity, pricing, and tax information directly from the quote record. If you make any tax-impacting changes to the order record, Salesforce recalculates the tax for the order.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Revenue Cloud doesn't support creating orders from future-dated contracts. The system defaults the Order Start Date to the current date. If the contract has a future start date, this date mismatch causes an error during order creation.

1. Open the quote record.
2. Click **Create Order**.
    
    Monitor your notifications to confirm the status of the order creation.