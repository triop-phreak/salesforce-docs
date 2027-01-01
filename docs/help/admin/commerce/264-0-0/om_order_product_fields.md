---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5c643fea9b243ce9bc172b3c5e4f916655061660698d18b781e37071494c95
title: Order Product Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3ef7b705b03ac705002c55c4353aa4f9cdd6004b5bd354d624a1653bca9b19a
description: The Order Product object represents an original product on an order. It can also represent a charge, such as a delivery charge. With an order product summary change, it can represent a change to a product on an order, such as a return or cancellation. In Order Management, you usually interact with order product summaries instead of order products.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Fields

The Order Product object represents an original product on an order. It can also represent a charge, such as a delivery charge. With an order product summary change, it can represent a change to a product on an order, such as a return or cancellation. In Order Management, you usually interact with order product summaries instead of order products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Product object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19680e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19680e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Adjusted Product Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The order product amount, including adjustments, but not tax. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Adjusted Product Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The tax on the adjusted product subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Adjusted Product Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The order product amount, including adjustments and tax.</p>
              <p style="margin-bottom:0;">Adjusted Product Subtotal
                with Tax = Adjusted Product Subtotal + Adjusted Product Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Available Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The amount of an order product that is available to be reduced. An order product is
              reducible only if the available quantity is greater than zero (0).</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The user who created the order product record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The date when the order product record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Distributed Order Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total amount, not including tax, of order-level price adjustments applied to the
                order product.</p>
              <ul>
                <li>Applies only to order products of type Order Product.</li>
                <li>Used only when the Order Adjustment Group has a type value of Header.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Distributed Order Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The tax on distributed order adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Distributed Order Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total amount, including taxes, of order-level price adjustments applied to the
                order product.</p>
              <p style="margin-bottom:0;">Distributed Order Adjustments with Tax = Distributed Order Adjustments +
                Distributed Order Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The last day that the order product is available.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The unit price of the order product, including tax. This field is populated only when
              using a tax locale type of Gross.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The user who last changed the order product record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The date when the order product record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Line Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The description of the order product. During checkout this field is populated with the
              order product name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Line Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The numerical value used to order lines on the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">List Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The list price for the order product. This value is inherited from the associated
              Price Book Entry when the order is created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The order that contains the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Order Delivery Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The order delivery group for the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Order Product Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The auto-generated number used to identify the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Original Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The original order product that a reduction order is reducing.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The name of the order product</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The total amount, not including tax, of the product-level price adjustments on the
              order product. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The tax on product adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total amount, including tax, of the product-level price adjustments on the order
                product.</p>
              <p style="margin-bottom:0;">Product Adjustments with Tax = Product Adjustments + Product Adjustments
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The price of the product, not including tax or adjustments.</p>
              <p style="margin-bottom:0;">Product Subtotal = Unity
                Price x Quantity</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The tax on the product subtotal. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Subtotal (Rounded)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The rounded product subtotal amount, before tax and adjustments. For currencies with
              decimal values of 0.5 and higher, this amount is rounded up to the next highest whole unit
              of currency.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Product Subtotal (Rounded) with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The rounded product subtotal amount, including tax. For currencies with decimal values
              of 0.5 and higher, this amount is rounded up to the next highest whole unit of
              currency.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The number of units ordered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Related Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">For change orders, this field shows the original order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The start date of availability for the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The total amount, not including taxes, of all price adjustments on the order
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The tax on total adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total amount, including taxes, of all price adjustments on the order
                product.</p>
              <p style="margin-bottom:0;">Total Adjustments with Tax = Total Adjustments + Total Adjustments
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total amount, including tax and price adjustments, of the order product.</p>
              <p style="margin-bottom:0;">Total
                Amount with Tax = Total Price + Total Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The total price of the order product, including tax, but not adjustments.</p>
              <p style="margin-bottom:0;">Total
                Price = Product Subtotal + Product Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Total Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The total tax for the order product, including adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The type of the order product. Each type corresponds to one type code.</p>
              <p>Possible
                values and corresponding type codes (in parentheses) are:</p>
              <ul>
                <li>Delivery Charge (Charge)—Indicates that the order product represents a delivery
                  charge.</li>
                <li>Order Product (Product)—Indicates that the order product represents any other type of
                  product, service, or charge.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">
              <p>The type code of the order product.</p>
              <p>The type code of the order
                product.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Charge—Indicates that the order product represents a delivery charge.</li>
                <li>Product—Indicates that the order product represents any other type of product, service,
                  or charge.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e66 ">Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19680e69 ">The unit price of the order product. </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")