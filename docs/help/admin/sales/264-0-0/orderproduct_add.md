---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ca77f0b538de5c8d053630957a8527310eb8d82d93eb6fe054cc3c791079b1a
title: Add Products to an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/orderproduct_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.orderproduct_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcb9e13476d0c7d14cfb3e044b862ca1a762be0726d2870da7c685fe4d977d37
description: Track what you’re selling by adding products to your customers’ order records.
products:
  - Sales Cloud
release: "264"
---
# Add Products to an Order

Track what you’re selling by adding products to your customers’ order records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37488e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37488e76 ">To add products to an order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37488e76 ">Edit on orders</td>

          </tr>
        </tbody>
      </table>

- You can use only one price book per order.
- You can add order products to draft orders only.
- To show the Add Products button, make sure the order has a related price book and the first order product has a related price book entry. See [Enable Orders Without Price Books](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_without_pricebooks.htm&release=264.0.0&type=5 "To let your sales teams use orders in Salesforce while managing products and price books in an external platform, enable orders without price books.").

1. Open the order that you want to add products to.
2. In the Order Products related list, click **Add Products**.
3. If a price book isn’t selected for this order, select the price book that you want to use, and then save your changes.
4. Select the products to add to your order.
5. Enter a quantity and unit price for each order product.
6. Add line descriptions if needed.
7. Save your changes.

#### See Also

- [Editing and Deletion Limitations for Orders and Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.order_edit.htm&release=264.0.0&type=5 "Some fields aren’t editable after an order is created. Others aren’t editable after an order has been reduced.")
- [Considerations for Activation Limitations](https://help.salesforce.com/s/articleView?id=sales.order_activate.htm&release=264.0.0&type=5 "Protect the integrity of your order data with activation limitations for orders and reduction orders.")
- [Order Products](https://help.salesforce.com/s/articleView?id=sales.orderproduct_overview.htm&release=264.0.0&type=5 "An order product is a product or service that’s provided to a customer according to an associated order.")
- [Orders](https://help.salesforce.com/s/articleView?id=sales.order_overview.htm&release=264.0.0&type=5 "Use orders to track your customers’ requests for products and services.")