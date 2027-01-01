---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdb80db511da2aff4cec61ed34acbea3244235fbcaa419c0e8d4d6ccaf6b5ef2
title: Order Summary and the Order Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_summary_order_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_summary_order_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9abf0070166aa5cf66cb220182143455aa00df378692c400f148f3e1dffb28c
description: The order summary consolidates all order information—from order capture through fulfillment, payment collection, shipping, delivery, and service—and displays it in a single view. Use the order summary to manage the entire order lifecycle.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Summary and the Order Lifecycle

The order summary consolidates all order information—from order capture through fulfillment, payment collection, shipping, delivery, and service—and displays it in a single view. Use the order summary to manage the entire order lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When a shopper or buyer submits an order from your ecommerce storefront, the details of the transaction are transmitted to Order Management and two data objects are created: an order and an order summary. The order, which represents the initial transaction, becomes the foundation of the order summary. At this point, all information in the order and order summary match, the order is locked, and all subsequent order activity is tracked using the order summary.

Order Management also creates other order objects to represent specific elements, such as products, payments, and shipping. In addition, substantive changes to an order, such as a cancellation or return, generate a change order object. As an order moves through the order lifecycle stages, the order summary is updated so that you always have a current view of an order’s status.

From the order summary, you can see all information about the order, including:

- Who placed the order and when it was submitted
- What was ordered (products, quantities, and prices)
- What items have been allocated
- What items have been fulfilled
- What items can be canceled or returned
- What items have been canceled
- What items have been returned
- Where and how items were shipped
- How much money has been authorized, captured, and invoiced
- How much money has been refunded on returned and canceled items
- All activity on the order since it was submitted
- Active process exception alerts

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note

An order summary can hold up to 2000 products, however the Order Management service flows can process up to 100 products only.

For example, a merchant wants to return 135 product from an order containing 250 products. The merchant runs the Return flow twice, because the maximum number of products that can be serviced is 100.

You can access related records from links on the Order Summary page in the Order Management Console.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16804e115">Transaction Order Attributes</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16804e118">Order Summary Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Transaction Order Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d16804e115 ">
            <ul>
              <li>Represents the shopper’s or buyer’s intent, including order creation (order) and changes
                (change order)</li>

              <li>Associated with one order summary</li>

              <li>Doesn’t change after it’s activated</li>

              <li>Can be used to report bookings</li>

            </ul>
          </td>

          <td data-label="Order Summary Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d16804e118 ">
            <ul>
              <li>Provides a single view of the current state of an order, including fulfillment status,
                order changes, cancellations, and returns</li>

              <li>Can’t exist without the original transaction order</li>

              <li>Is read-only for financial order data</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Order Management Objects](https://help.salesforce.com/s/articleView?id=commerce.om_order_objects.htm&release=264.0.0&type=5 "Order Management objects, together with existing objects, represent the elements of an order as the order progresses through the order lifecycle. The process for creating records in Order Management depends on your storefront. For example, if you use Salesforce B2C Commerce, the B2C Commerce Integration imports order data into Order Management. The terms “item” and “product” are used interchangeably throughout Order Management. Usually, technical areas like APIs and flow actions use “item,” while the user interface uses “product.”")
- [Order Management Lifecycle](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_management.htm&release=264.0.0&type=5 "As an order moves through the order lifecycle, it progresses through four stages: capture, fulfillment, delivery, and post fulfillment. These stages determine which services you can perform on an order. Managed and unmanaged orders are processed differently during the order lifecycle.")