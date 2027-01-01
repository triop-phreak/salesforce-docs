---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7430cc9cb906887a38cec487a7b72129545ffb7bab18f211c5ea74989d47ac08
title: Order Product Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bebdc4c28165946d7e8418cf0ab5c3d64a68298c4aff2abf6b8167dd4e7837fb
description: The Order Product Summary object represents the current state of a product in an order summary. It tracks status by quantity. For example, it could show an ordered quantity of 3, a canceled quantity of 1, and a fulfilled quantity of 2. This object is associated with an original order product and the order product summary changes that apply to it, such as returns or cancellations.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Summary Fields

The Order Product Summary object represents the current state of a product in an order summary. It tracks status by quantity. For example, it could show an ordered quantity of 3, a canceled quantity of 1, and a fulfilled quantity of 2. This object is associated with an original order product and the order product summary changes that apply to it, such as returns or cancellations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The read-only Order Item Summary and Order Item Summary Change objects are system-generated and contain summary information related to products in an order. They provide summary information on Order Products, such as the total quantity, total price, and other aggregated data. However, these objects don’t have record-level access or CRUD operations like other standard or custom objects in Salesforce.

If you must perform CRUD operations on Order Products records, work with the Order Item object that represents an individual line item or product in an order. The Order Item object supports CRUD operations, and you can create, read, update, and delete specific Order Product records. To access and manage Order Products records, use the Order Item object instead.

This table lists the fields on the Order Product Summary object. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7739e69">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7739e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Adjusted Line Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The amount, including adjustments but not tax, of the order item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Adjusted Line Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the adjusted line subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The total, not including tax, of all the price adjustments applied to the order
              product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The total, with tax, of all the price adjustments applied to the order product
                summary.</p>
              <p style="margin-bottom:0;">Adjustments with Tax = Adjustments + Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The description of the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Distributed Order Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The total, not including tax, of all the order-level price adjustments applied to the
              order product summary. The amount includes order adjustment line item summaries that belong
              to order adjustment group summaries of type Header.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Distributed Order Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the distributed order adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Distributed Order Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The total, including tax, of the order-level price adjustments applied to the order
                product summary.</p>
              <p style="margin-bottom:0;">Distributed Order Adjustments with Tax = Distributed Order Adjustments +
                Distributed Order Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The end date of the order item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The unit price, including tax, of the order item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The total, not including tax, of all non order-level price adjustments applied to the
                order product summary. </p>
              <p style="margin-bottom:0;">The line adjustments amount includes order product adjustment line
                summaries that don’t belong to an order adjustment group summary, or that belong to an
                order adjustment group summary of type Split Line.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the line adjustments amount. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The total, including tax, of all non order-level price adjustments applied to the
                order product summary.</p>
              <p style="margin-bottom:0;">Line Adjustments with Tax = Line Adjustments + Line Adjustments
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The amount, not including adjustments or tax, of the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the line subtotal amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Line Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The amount, including tax but not adjustments, of the order product summary.</p>
              <p style="margin-bottom:0;">Line
                Subtotal with Tax = Line Subtotal = Line Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">List Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The list price of the product represented by this order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The name of the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Order Delivery Group Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The order delivery group summary associated with the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Order Line Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The order line number assigned to the order item summary.</p>
              <p style="margin-bottom:0;">For example, if this
                record is the third in the displayed list of order product summaries belonging to the order
                summary, the value is 3.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The order summary associated with the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Original Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The original order product associated with the order product summary.</p>
              <p style="margin-bottom:0;">This field is
                blank for unmanaged order summaries.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The total, including adjustments but not tax, of the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Price Book Entry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The price book associated with the order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The product represented by the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The product code of the product represented by the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Product SKU</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The SKU of the product associated with the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The quantity of products represented by the order product summary. This value
              typically represents the current quantity minus cancellations and returns.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Allocated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The allocated quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Canceled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The canceled quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Fulfilled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The fulfilled quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Ordered</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The ordered quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Reshipped</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The reshipped quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Return Initiated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The quantity of products pending return on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Returned</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The returned quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Quantity Shipped</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The shipped quantity of products on the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">Start date of the order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The status of the order product summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Allocated</li>
                <li>Canceled</li>
                <li>Fulfilled</li>
                <li>Ordered (Default)</li>
                <li>Partially Allocated</li>
                <li>Partially Fulfilled</li>
                <li>Reshipped</li>
                <li>Return Initiated</li>
                <li>Returned</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The total price, including tax, of the order product summary.</p>
              <p style="margin-bottom:0;">Total with Tax =
                Pretax Total + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">
              <p>The type of the order product summary. Each type corresponds to one type
                code.</p>
              <p>Possible values and corresponding type codes (in parentheses) are:</p>
              <ul>
                <li>Delivery Charge (Charge)—Indicates that the order product summary represents a delivery
                  charge.</li>
                <li>Order Product (Product)—Indicates that the order product summary represents any other
                  type of product, service, or charge.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e69 ">Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7739e72 ">The unit price of the product represented by the order product summary. Represents the
              net value of the product. </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")