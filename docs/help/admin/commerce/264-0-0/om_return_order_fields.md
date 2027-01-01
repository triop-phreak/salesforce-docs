---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0d105d1d777a2cdc85501b2f5045b8ae0ef833723f3d7b30e63a4e941a06de1
title: Return Order Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab67378a322a66f51d382407b76e2a2f73ad090f9566dbf3a53f1408e927fcac
description: The Return Order object represents the return of order products. A return order is associated with one order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return Order Fields

The Return Order object represents the return of order products. A return order is associated with one order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Return Order object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21191e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21191e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The account associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The case associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The contact associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The user who created the return order record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The date when the return order record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The description of the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The location where the order products are being returned to. For example, if the
              return order tracks the return from a customer’s home address to a warehouse, the warehouse
              is the destination location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Expected Arrival Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The date when the order items are expected to arrive at the destination location.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Expiration Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The date when the return authorization expires.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The user who last changed the return order record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The date when the return order record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Life Cycle Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">Specifies whether the order summary is managed by Salesforce Order Management
              (MANAGED) or by an external system (UNMANAGED). An unmanaged order summary is stored in
              Salesforce Order Management for reference purposes.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The order associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The order summary associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The owner of the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The adjusted total, not including tax, of the return order line items.&nbsp;The pretax
              total includes all products and delivery charges on the return order. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The total amount, not including tax, of the price adjustments applied to the products
              on the return order.&nbsp;This value includes only return order line items of type Order
              Product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The tax on product adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The total amount, including tax, of the price adjustments applied to the products on
                the return order.&nbsp;This value includes only return order line items of type Order
                Product.</p>
              <p style="margin-bottom:0;">Product Adjustments with Tax = Product Adjustments + Product Adjustments
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The total amount, not including tax, of the product charges on the return order.&nbsp;This
              value includes only return order line items of type Order Product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The tax on the product subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Product Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The total amount, including tax, of the product charges on the return order.&nbsp;This
                value includes only return order line items of type Order Product.</p>
              <p style="margin-bottom:0;">Product Subtotal with
                Tax = Product Subtotal + Product Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Returned By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The customer who is returning the order items.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Return Order Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The auto-generated number assigned to the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Ship From Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The return shipping address. This address tracks the location of the items at the
              start of the return. For example, if a customer is returning an item, the Ship From Address
              is the customer’s address. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The type of shipment associated with the return order.</p>
              <div>
                <p>Possible values are:</p>
                <ul>
                  <li>Standard (default)</li>
                  <li>Rush</li>
                  <li>Overnight</li>
                  <li>Next Business Day</li>
                  <li>Pick Up</li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The total amount, not including tax, of the price adjustments applied to the shipping
              charges on the return order. This value includes adjustments only to return order line items
              of type Delivery Charge.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The tax on the shipping adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The total amount, including tax, of the price adjustments applied to the shipping
                charges on the return order. This value includes adjustments only to return order line items
                of type Delivery Charge.</p>
              <p style="margin-bottom:0;">Shipping Adjustments with Tax = Shipping Adjustments + Shipping
                Adjustments Tax </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The total amount, not including tax, of the shipping charges on the return
              border.&nbsp;This value includes only return order line items of type Delivery Charge. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The tax on the shipping subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Shipping Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The total amount, including tax, of the shipping charges on the return border.&nbsp;This
                value includes only return order line items of type Delivery Charge.</p>
              <p style="margin-bottom:0;">Shipping Subtotal
                with Tax = Shipping Subtotal + Shipping Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The item’s location at the start of the return. For example, if a customer is
              returning an item, the source location is the Ship From Address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The status of the return order.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Draft<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> A return order created as a Draft isn't considered if you create a second return order. This can cause rounding discrepancies in the order amounts.
                      </div>
                    </div>
                  </div>
                </li>
                <li>Submitted</li>
                <li>Approved</li>
                <li>Canceled</li>
                <li>Closed</li>
              </ul>
              <p style="margin-bottom:0;">Each Status corresponds to one or more Status Category value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Status Category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The status category of the return order.</p>
              <p>Return order processing depends on this
                value. Each status category corresponds to one or more statuses.</p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Activated</li>
                <li>Canceled</li>
                <li>Closed</li>
                <li>Draft</li>
              </ul>
              <p style="margin-bottom:0;">Orders are created with a status corresponding to the Status Category of Activated.
                The default statuses corresponding to Activated are Submitted and Approved.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Tax Locale Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>Indicates the method used to handle tax on the original order associated with the
                order summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Gross—Displays most prices and taxes as combined values. Usually applies to taxes like
                  value-added tax (VAT).</li>
                <li>Net—Displays most prices and taxes as separate values. Usually applies to taxes like
                  sales tax. </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21191e69 ">
              <p>The total, including adjustments and tax, of the products and delivery charges on the
                return order.</p>
              <p style="margin-bottom:0;">Total with Tax = Pretax Total + Tax</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")