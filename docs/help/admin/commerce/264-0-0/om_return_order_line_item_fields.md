---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efc050f04d07d4b9efea55bc57b83c5163626acc9f4bb0899b05bd9565806d76
title: Return Order Line Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_line_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_line_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c19ad57ac6275605f5923fff0fadb37cb02f95e935918cc241594e9cf2f14d57
description: The Return Order Line Item object represents a specific order product that is associated with a return order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return Order Line Item Fields

The Return Order Line Item object represents a specific order product that is associated with a return order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Return Order Line Item object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18599e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18599e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The total amount, not including tax, of all price adjustments applied to the return
              order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The tax on adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The total amount, including tax, of all price adjustments applied to the return order
                line item.</p>
              <p style="margin-bottom:0;">Adjustment with Tax = Adjustments + Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The asset associated with the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Change Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The change order item associated with the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The user who created the return order line item record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The date when the return order line item record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The description of the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The location where the order product is being returned to. For example, if the return
              order tracks the return from a customer’s home address to a warehouse, the warehouse is the
              destination location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The unit price, including tax, of the product represented by the associated order
              product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The user who created the return order line item record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The date when the return order line item record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Line Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The total amount, not including adjustments or tax, of the return order line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Line Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The tax on the line subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Line Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The total amount, including tax, of the return order line item.</p>
              <p style="margin-bottom:0;">Line Subtotal with
                Tax = Line Subtotal + Line Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The order product associated with the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Order Product Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The order product summary associated with the return order line item. If an order
              product summary is associated with multiple return order line items, they must all have
              different reasons for return. Duplicating the reason breaks the refund calculation.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The total amount, including adjustments but not tax, of the return order line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Processing Plan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>Indicates the preferred disposition of the item following its return.</p>
              <p>Possible
                values are:</p>
              <ul>
                <li>Repair—Repair the item and return it to the owner.</li>
                <li>Discard—Discard the item.</li>
                <li>Salvage—Salvage the item’s working parts.</li>
                <li>Restock—Return the item to your inventory.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The product associated with the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Quantity Expected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The quantity of items expected to be returned.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Quantity Received</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The quantity of items received for return.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Quantity Rejected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The quantity of items rejected for return.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Quantity Returned</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The quantity of items being returned. If multiple types of products are being
              returned, each product is tracked in a different return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Quantity Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The unit of measure for the returned item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Reason for Rejection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The reason for rejecting a returned item.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Damaged Item</li>
                <li>Expired Warranty</li>
                <li>Missing Item or Part</li>
                <li>Wrong Item</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Reason for Return</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The reason the item is being returned.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Damaged</li>
                <li>Defective</li>
                <li>Duplicate Order</li>
                <li>Wrong Item</li>
                <li>Wrong Quantity</li>
                <li>Not Satisfied</li>
                <li>Outdated</li>
                <li>Other</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Repayment Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The method by which the customer will be reimbursed for the item being
                returned.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Replace—The item will be replaced.</li>
                <li>Refund—The item will be returned, and the customer will be refunded.</li>
                <li>Credit—The item will be returned, and the customer will receive a credit toward a
                  future purchase.</li>
                <li>Return—The item will be returned to the customer, for example, following repairs.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Return Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The return order that the return order line item belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Return Order Line Item Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The auto-generated number assigned to the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The item’s location at the start of the return. For example, if a customer is
              returning an item, the source location is the Ship From Address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The total amount, including adjustments and tax, of the return order line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The type of the return order line item. The type indicated here matches the type of
                the associated order item summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Delivery Charge—Indicates that the return order line item represents a delivery
                  charge.</li>
                <li>Order Product—Indicates that the return order line item represents a product, service,
                  or charge.</li>
              </ul>
              <p style="margin-bottom:0;">Each Type corresponds to one Type Code.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">
              <p>The type code of the return order line item. The type code indicated here matches the
                type code of the associated order item summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Charge</li>
                <li>Product</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e66 ">Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18599e69 ">The unit price of the return order line item. </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")