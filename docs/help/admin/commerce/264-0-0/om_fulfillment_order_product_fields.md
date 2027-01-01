---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d89ccfa62a805a15df0d6c3acb01430f0897118ade46bf6b76a07e25bef68e3
title: Fulfillment Order Product Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_order_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469b3fbcb44e372450ad46d41fc2918d4386cbcd35817817ded9cab955870aab
description: The Fulfillment Order Product object represents a product or delivery charge associated with a fulfillment order. It’s associated with one order product summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Order Product Fields

The Fulfillment Order Product object represents a product or delivery charge associated with a fulfillment order. It’s associated with one order product summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Fulfillment Order Product object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16384e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16384e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The total amount of price adjustments applied to the fulfillment order
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The tax on the adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>The total amount, including tax, of the price adjustment applied to the fulfillment
                order product.</p>
              <p style="margin-bottom:0;">Total Adjustment with Tax = Adjustments + Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The description of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The end date of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Fulfillment Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The fulfillment order associated with the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The unit price, including tax, of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Line Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The price, not including adjustments or tax, of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Line Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The tax on the line subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Line Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>The price, including tax, of the fulfillment order product.</p>
              <p style="margin-bottom:0;">Line Subtotal with Tax =
                Line Subtotal + Line Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The original order product for the order product summary associated with the
              fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Order Product Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The order product summary associated with the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The price, including adjustments but not tax, of the fulfillment order product.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The current quantity of the fulfillment order product. This amount is equal to the
              quantity on the original order minus cancellations.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Quantity on the Original Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The original quantity of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Quantity Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The unit of measure for the quantity, for example, unit, gallon, ton, or case.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Reship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">Indicates whether the fulfillment order product belongs to a reshipment. The default
              is false.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Reship Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>If the fulfillment order product belongs to a reshipment, indicates the reason for the
                reshipment.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Damaged</li>
                <li>Lost</li>
                <li>Unknown</li>
                <li>Wrong Item</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The start date of the fulfillment order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>The total amount, including adjustments and tax, of the fulfillment order
                product.</p>
              <p style="margin-bottom:0;">Total with Tax = Pretax Total + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>The type of the fulfillment order product. Matches the type of the associated order
                product summary. </p>
              <p>Each type corresponds to one type code, shown here in
                parentheses.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Delivery Charge (Charge)—Indicates that the order product summary represents a delivery
                  charge.</li>
                <li>Order Product (Product)—Indicates that the order product summary represents any other
                  type of product, service, or charge.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">
              <p>The type code of the fulfillment order product. Matches the type code of the
                associated order product summary. Processing depends on this value.</p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Charge—Indicates that the order product summary represents a delivery charge.</li>
                <li>Product—Indicates that the order product summary represents any other type of product,
                  service, or charge.</li>
              </ul>
              <p style="margin-bottom:0;">Each type category corresponds to one or more types.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e63 ">Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16384e66 ">The unit price of the fulfillment order product.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")