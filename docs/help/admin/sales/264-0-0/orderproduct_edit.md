---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6de601decaf4a6f63818004e9862b63140e226325f850a9d242c0871405a4ed6
title: Editing and Deletion Considerations for Order Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/orderproduct_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.orderproduct_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0510d855ed5065d44ce041fa1a44edc0ef537bf564c92b0df2dc7b777d3a1752
description: Depending on whether the parent order has been activated or reduced, limitations on when you can edit or delete order products apply.
products:
  - Sales Cloud
release: "264"
---
# Editing and Deletion Considerations for Order Products

Depending on whether the parent order has been activated or reduced, limitations on when you can edit or delete order products apply.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reduction orders are available only in Salesforce Classic: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77706e92">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">To edit an order product on a draft order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">Edit on Orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">To delete an order product on a draft order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">Edit on Orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">To edit order products on an activated order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77706e92 ">Edit Activated Orders</td>

        </tr>
      </tbody>
    </table>

- When the Enhanced Commerce Orders setting is enabled, additional rules apply to editing orders after they are activated. For example, if an OrderItem has any other records (such as OrderSummary and ChangeOrder) or any price-impacting fields (such as Quantity and UnitPrice), the order can't be changed after it's activated even if you have the Edit Activated Order user permission.
- After an order or reduction order is activated, you can’t delete its order products. But you can still edit an order product’s fields.
- After an order product has been reduced, you can no longer edit or delete the order product in that order.

#### See Also

- [Add Products to an Order](https://help.salesforce.com/s/articleView?id=sales.orderproduct_add.htm&release=264.0.0&type=5 "Track what you’re selling by adding products to your customers’ order records.")
- [Add Products to a Reduction Order](https://help.salesforce.com/s/articleView?id=sales.orderproductreduction_add.htm&release=264.0.0&type=5 "After creating a reduction order, indicate which products need to be reduced and the quantities to reduce those products.")
- [Order Products](https://help.salesforce.com/s/articleView?id=sales.orderproduct_overview.htm&release=264.0.0&type=5 "An order product is a product or service that’s provided to a customer according to an associated order.")
- [Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.orderreduction_overview.htm&release=264.0.0&type=5 "Use reduction orders to track requests to reduce, return, deactivate, or disable a customer’s products or services.")