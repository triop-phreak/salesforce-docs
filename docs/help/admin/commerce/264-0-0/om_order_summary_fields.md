---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccaea46f8550565dde3f2eb4d6c1cb9812e4fa738a343ce314261e0eba78d449
title: Order Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d76586cb0e70406d80db6ca57b3238c51b7a01d7355ee75627ced8965212e2cf
description: The Order Summary object represents the current properties and state of an order, including fulfillment information. It’s associated with one order that represents the original order. The order summary’s values are the sums of the values in the original order and subsequent orders representing changes, such as returns or cancellations.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Summary Fields

The Order Summary object represents the current properties and state of an order, including fulfillment information. It’s associated with one order that represents the original order. The order summary’s values are the sums of the values in the original order and subsequent orders representing changes, such as returns or cancellations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Summary object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10736e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10736e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The account or person account associated with the order summary. It represents the
              shopper in the storefront.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Active Process Exception Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The total number of active process exceptions on the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Billing Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The billing address associated with the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Billing Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The ID of the contact associated with the order summary. It represents the shopper in
              the storefront when not using person accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Billing Email Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The email address of the billing address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Billing Phone Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The phone number of the billing address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Business Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The business model of the order summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>B2B</li>
                <li>B2C</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The description of the order summary. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount of distributed adjustments applied to order product summaries
                belonging to the order summary.</p>
              <p style="margin-bottom:0;">Order Adjustments = Order Product Adjustments + Order
                Shipping Adjustments</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The tax on the order adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount of distributed adjustments, including tax, applied to order product
                summaries belonging to the order summary.</p>
              <p style="margin-bottom:0;">Order Adjustments with Tax = Order Adjustments +
                Order Adjustment Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Lifecycle Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">Indicates whether the order summary is managed by Salesforce Order Management
              (MANAGED) or by an external system (UNMANAGED).</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Product Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount, not including tax, of all order-level price adjustments applied to
                order product summaries of type Order Product belonging to the order summary.</p>
              <p style="margin-bottom:0;">This value
                includes order product adjustment line item summaries that belong to order adjustment group
                summaries of type Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Product Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The tax on the order product adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Product Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount, including tax, of all order-level price adjustments applied to order
                product summaries of type Order Product belonging to the order summary.</p>
              <p style="margin-bottom:0;">Order Product
                Adjustments with Tax = Order Product Adjustments + Order Product Adjustments
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Product Line Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The total number of unique products ordered on the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Shipping Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount, not including tax, of all order-level price adjustments applied to
                order product summaries of type Delivery Charge belonging to the order summary.</p>
              <p style="margin-bottom:0;">This value
                includes order product adjustment line item summaries that belong to order adjustment group
                summaries of type Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Shipping Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The tax on the order shipping adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Shipping Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount, including tax, of all order-level price adjustments applied to order
                product summaries of type Delivery Charge belonging to the order summary.</p>
              <p>Order Shipping
                Adjustments with Tax = Order Shipping Adjustments + Order Shipping Adjustments
                Tax</p>
              <p style="margin-bottom:0;">This value includes order product adjustment line item summaries that belong to
                order adjustment group summaries of type Header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Order Summary Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The auto-assigned number of the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Ordered Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The date of the original order associated with the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Original Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The original order associated with the order summary</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Owner Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The user who owns the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">PO Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The date of the purchase order date associated with the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">PO Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The purchase order number associated with the original order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Pretax Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The amount, including adjustments but not tax, of all order product summaries
                belonging to the order summary.</p>
              <p style="margin-bottom:0;">Pretax Subtotal = Subtotal + Shipping</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Price Book</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The price book associated with the order summary. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Routing Attempts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The number of attempts that have been made to route the order summary to inventory
              locations.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Sales Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The sales channel associated with the order summary. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Shipping</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The total amount, including product-level adjustments but not order-level adjustments
              or tax, of all order product summaries of type Delivery Charge belonging to the order
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Shipping Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The tax on the shipping amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Shipping with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The total amount, including adjustment and tax, of all order product summaries of type
                Delivery Charge belonging to the order summary.</p>
              <p style="margin-bottom:0;">Shipping with Tax = Shipping + Shipping
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The status of the order summary, determined by the quantity fields and <a href="https://help.salesforce.com/s/articleView?id=commerce.om_order_product_summary_statuses.htm&amp;release=264.0.0&amp;type=5" title="The order product summary status shows where an order product is in the order lifecycle. This status is determined by the order product summary’s quantity fields.">status criteria</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The amount, including product-level adjustments but not order-level adjustments or
              tax, of all order product summaries of type Order Product belonging to the order
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The tax on the subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>The amount, including adjustment and tax, of all order product summaries of type Order
                Product belonging to the order summary.</p>
              <p style="margin-bottom:0;">Subtotal with Tax = Subtotal + Subtotal
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Suspended</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">Indicates whether the order summary is suspended. The default is false.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The sum of all tax lines on the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Tax Locale Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">
              <p>Indicates the method used to handle tax on the original order associated with the
                order summary.</p>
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
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e63 ">Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10736e66 ">The total amount, including adjustments and tax, of the order summary.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")