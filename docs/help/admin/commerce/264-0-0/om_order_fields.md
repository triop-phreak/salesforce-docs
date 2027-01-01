---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94eab00a14be4eb173d0ba46eaa7a108ceeaa5e87067ac8151c191af788ff998
title: Order Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9439814eb07f220732e7084896590900c87767765f0ac764041d8bf05d63240c
description: The Order object represents the original order or a change to an order, such as a return or cancellation. It’s associated with one order summary, which represents the current state of an order. The order record values don’t usually change. In Order Management, you usually interact with order summaries instead of orders.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Fields

The Order object represents the original order or a change to an order, such as a return or cancellation. It’s associated with one order summary, which represents the current state of an order. The order record values don’t usually change. In Order Management, you usually interact with order summaries instead of orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40450e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40450e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Account Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The name of the account associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Account Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The number of the account associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Activated By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The user who activated the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Activated Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order was activated.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Billing Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The billing address for the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Billing Email Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The billing email address of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Billing Phone Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The billing phone number of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Company Authorized By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The user who authorized the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Company Authorized Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order was authorized.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Contract End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The last day that the contract associated with the order is in effect.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Contract Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The name of the contract associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Contract Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The number of the contract associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The user who created the order record. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Customer Authorized By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The contact who authorized the order. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Customer Authorized Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the contact authorized the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The description of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Last Approved Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order record was last approved.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Last Modified By Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The user who last modified the order record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Opportunity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The opportunity associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The total amount for the order products on the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order ends.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The name of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The order number assigned to the order (not the unique, system-generated number
              assigned during order creation).</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The user or queue that owns the order. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Reference Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The order reference number assigned to the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order becomes effective.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Order Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The type of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Ordered Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date when the order was placed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Original Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The original order that a reduction order is reducing, if the reduction order is
                reducing a single order.</p>
              <p style="margin-bottom:0;">If the reduction order is reducing more than one order, this
                field is blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">PO Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The date of the purchase order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">PO Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The number of the purchase order. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Price Book</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The price book associated with the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Reduction Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">Indicates whether the order is a reduction order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Related Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The original order from which a change order was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Sales Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The sales channel for the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Sales Store</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The sales store for the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Shipping Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The shipping address for the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Ship To Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The name of the shipping contact for the order</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The status of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Tax Locate Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>Indicates the method used to handle tax on the order.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Gross—Displays most prices and taxes as combined values. Usually applies to taxes like
                  value-added tax (VAT).</li>
                <li>Net—Displays most prices and taxes as separate values. Usually applies to taxes like
                  sales tax.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Delivery Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The total amount, including product-level adjustments but not order-level adjustments
              or tax, of all order products of type Delivery Charge for the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Delivery Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, including adjustments and tax, of all order products of type
                Delivery Charge for the order.</p>
              <p style="margin-bottom:0;">Total Adjusted Delivery Amount with Tax = Total Adjusted
                Delivery Amount + Total Adjusted Delivery Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Delivery Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The tax on the total adjusted delivery amount. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Product Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The total amount, including product-level adjustments but not order-level adjustments
              or tax, of all order products of type Order Product belonging to the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Product Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, including adjustments and tax, of all order products of type Order
                Product for the order.</p>
              <p style="margin-bottom:0;">Total Adjusted Product Amount with Tax = Total Adjusted Product
                Amount + Total Adjusted Product Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Adjusted Product Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The tax on the total adjusted product amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Delivery Distributed Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, not including tax, of all order-level price adjustments applied to
                order products of type Delivery Charge for the order.</p>
              <p style="margin-bottom:0;">Used only when the Order Adjustment
                Group has a type value of Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Delivery Distributed Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The tax on the total delivery distributed adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Delivery Distributed Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, including tax, of all order-level price adjustments applied to order
                products of type Delivery Charge for the order.</p>
              <p>Total Delivery Distributed Adjustments
                with Tax = Total Delivery Distributed Adjustments + Total Delivery Distributed Adjustments
                Tax</p>
              <p style="margin-bottom:0;">Used only when the Order Adjustment Group has a type value of Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Product Distributed Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, not including tax, of all order-level price adjustments applied to
                order products of type Order Product for the order.</p>
              <p style="margin-bottom:0;">Used only when the Order Adjustment
                Group has a type value of Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Product Distributed Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The tax on the total product distributed adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Product Distributed Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total amount, including tax, of all order-level price adjustments applied to order
                product summaries of type Order Product belonging to the order summary.</p>
              <p>Total Product
                Distributed Adjustments with Tax = Total Product Distributed Adjustments + Total Product
                Distributed Adjustments Tax.</p>
              <p style="margin-bottom:0;">Used only when the Order Adjustment Group has a type
                value of Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">
              <p>The total tax on all order products for the order.</p>
              <p style="margin-bottom:0;">Total Tax = Total Adjusted
                Delivery Tax + Total Adjusted Product Tax + Total Delivery Distributed Adjustments Tax +
                Total Product Distributed Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40450e69 ">The total amount of the order, including tax.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")