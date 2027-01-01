---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fa8b2aac6a52a07c9fee9e918cab8577051529cb8a03af722fbfe1ff52b5226
title: Fulfillment Order Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_order_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702537a45aa68bd35bfdedeaef61e35127992355422bb680a1c9069e70836b59
description: The Fulfillment Order object represents a group of products and delivery charges on a single order that have the same fulfillment location, delivery method, and recipient. The products can be included in one shipment or split into multiple shipments. A fulfillment order is associated with one order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Order Fields

The Fulfillment Order object represents a group of products and delivery charges on a single order that have the same fulfillment location, delivery method, and recipient. The products can be included in one shipment or split into multiple shipments. A fulfillment order is associated with one order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Fulfillment Order object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46589e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46589e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The account or person account associated with the fulfillment
              order. It represents the shopper in the storefront.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Bill To Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The contact associated with the fulfillment order. It represents
              the shopper in the storefront when not using person
              accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The date when the fulfillment order was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Fulfilled Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The location handling the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Fulfilled To Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The address of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Fulfilled To Email Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The email address of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Fulfilled To Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The phone number of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Fulfillment Order Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The auto-generated number of the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Invoice</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The invoice associated with the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Is Suspended</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">indicates whether the fulfillment order is suspended. The default
              is false.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Order Delivery Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The delivery method used for the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Order Recipient</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The name of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The order summary associated with the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The adjusted total, not including tax, of the fulfillment order
              line items, including products and delivery charges on the
              fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The total amount of the price adjustments applied to the products
              on the fulfillment order. This value includes adjustments only to
              fulfillment order line items of type Product Charge.  </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The tax on the product adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The total amount, including tax, of the price adjustments applied
                to the products on the fulfillment order. This value includes
                adjustments only to fulfillment order line items of type code
                Charge.</p>
              <p style="margin-bottom:0;">Product Adjustments With Tax = Product Adjustments +
                Product Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The price of the products on the fulfillment order. This value
              only includes adjustments to fulfillment order line items of type
              code Product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The tax on the product subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Product Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The price, including tax, of the products on the fulfillment
                order. This value only includes adjustments to fulfillment order
                line items of type code Product.</p>
              <p style="margin-bottom:0;">Product Subtotal with Tax =
                Product Subtotal + Product Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Reship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">Indicates whether the fulfillment order is for a reshipment. The
              default is false.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The total amount of the price adjustments applied to the delivery
              charges on the fulfillment order. This value includes adjustments
              only to fulfillment order line items of type code Charge.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The tax on the shipping adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The total amount, including tax, of the price adjustments applied
                to the delivery charges on the fulfillment order. This value
                includes adjustments only to fulfillment order line items of type
                code Charge.</p>
              <p style="margin-bottom:0;">Shipping Adjustments with Tax = Shipping Adjustments
                + Shipping Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The amount of the delivery charges on the fulfillment order. This
              value includes adjustments only to fulfillment order line items of
              type code Charge. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The tax on the shipping subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Shipping Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The amount, including tax, of the delivery charges on the
                fulfillment order.</p>
              <p style="margin-bottom:0;">Shipping Subtotal with Tax = Shipping Subtotal
                + Shipping Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The status of the fulfillment order. Each status corresponds to
                one status category, shown here in parentheses.</p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Allocated (Activated)</li>
                <li>Assigned (Fulfilling)</li>
                <li>Canceled (Canceled)</li>
                <li>Draft (Draft)</li>
                <li>Fulfilled (Closed)</li>
                <li>Pickpack (Fulfilling)</li>
              </ul>
              <p style="margin-bottom:0;">You can customize the status values, but you must include at
                least one status value for each status category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Tax Locale Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>Indicates the method used to handle tax on the original order
                associated with the order summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Gross—Displays most prices and taxes as combined values.
                  Usually applies to taxes like value-added tax (VAT).</li>
                <li>Net—Displays most prices and taxes as separate values.
                  Usually applies to taxes like sales tax.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Total Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">The sum of the quantities of the fulfillment order line items
              included in the fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The total, including adjustments and tax, of the products and
                delivery charges on the fulfillment order.</p>
              <p style="margin-bottom:0;">Total with Tax = Pretax
                Total + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e63 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46589e66 ">
              <p>The type of the fulfillment order. Each type corresponds to one
                type category, shown here in parentheses.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Download (Digital)</li>
                <li>Email (Digital)</li>
                <li>In Store Pickup (Physical)</li>
                <li>Retail Store (Physical)</li>
                <li>Supplier (Dropship)</li>
                <li>Warehouse (Physical)</li>
              </ul>
              <p style="margin-bottom:0;">You can customize the status values, but you must include at
                least one status value for each status category.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")