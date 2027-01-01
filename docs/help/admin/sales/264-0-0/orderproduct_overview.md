---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4beab51551bbad132aa060288ddfaea0bf3b81ede6ab50770d83fe4caf4f35
title: Order Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/orderproduct_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.orderproduct_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3f69ccc10ceebaf69a50923058a16826e449865571ba9a1b2677f0944346e4
description: An order product is a product or service that’s provided to a customer according to an associated order.
products:
  - Sales Cloud
release: "264"
---
# Order Products

An order product is a product or service that’s provided to a customer according to an associated order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reduction orders are available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62029e95">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62029e95 ">To create or update order products on an order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62029e95 ">Edit on orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62029e95 ">To delete order products:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62029e95 ">Edit on orders</td>

        </tr>
      </tbody>
    </table>

All order products in an order are associated with a price book. The Order Products related list on an order indicates in parentheses which price book the order is associated with. For example, if the Government price book is associated with your order products, the related list is titled Order Products (Government).

A reduction order product is a product or service to be returned, reduced, deprovisioned, or disabled according to an associated reduction order. Each reduction order product is directly associated with an order product.

#### See Also

- [Add Products to a Reduction Order](https://help.salesforce.com/s/articleView?id=sales.orderproductreduction_add.htm&release=264.0.0&type=5 "After creating a reduction order, indicate which products need to be reduced and the quantities to reduce those products.")
- [Orders](https://help.salesforce.com/s/articleView?id=sales.order_overview.htm&release=264.0.0&type=5 "Use orders to track your customers’ requests for products and services.")
- [Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.orderreduction_overview.htm&release=264.0.0&type=5 "Use reduction orders to track requests to reduce, return, deactivate, or disable a customer’s products or services.")