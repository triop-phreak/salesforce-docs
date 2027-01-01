---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef0596eb0a0fc3308076f4af564dc19fe0994071fe890ef3883f0eb88d8b97b8
title: Return Order Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_return_order_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca5158a43efdcdcbda3ed1af4f740078a4e588585e2a9f992f5e06f6ce858831
description: Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Return Order Fields

Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Return Order

Return orders track the return or repair of products and inventory.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147700e86">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147700e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The account associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The case associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The contact associated with the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">Notes or context about the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The location where the items are being returned to. For example,
              if the return order tracks the return of products from a mobile
              worker’s van to a warehouse, the warehouse is the destination
              location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Expected Arrival Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The date when the items are expected to arrive at the destination
              location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The order associated with the return order. When you associate a
              return order with an order, you can associate the return order’s
              line items with order products.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The owner of the return order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Product Request</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">
              <p>The product request associated with the return order. When you
                associate a return order with a product request, you can associate
                the return order’s line items with the product request’s line
                items.</p>
              <p style="margin-bottom:0;" dir="ltr">A return order can be related to a product
                request if the return order tracks the return of unused products
                or products to be repaired or replaced. For example, a mobile
                worker creates a product request for three motors to prepare for
                a field visit. If the worker finds that only two motors are
                needed, they can create a return order to return the third to
                the original location and list the product request in this
                field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Product Service Campaign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The product service campaign associated with the return
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Return Order Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">(Read only) Auto-generated number identifying the return
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Returned By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The user returning the items.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Ship From Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The return shipping address. This address tracks the location of
              the items at the start of the return or repair. For example, if a
              customer is returning an item, the Ship From address is the
              customer’s address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Shipment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">
              <p>The type of shipment associated with the return order. Available
                values are:</p>
              <ul>
                <li>Standard (default value)</li>
                <li>Rush</li>
                <li>Overnight</li>
                <li>Next Business Day</li>
                <li>Pickup</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">The items’ location at the start of the return or repair. For
              example, if the return order tracks the return of products from a
              mobile worker’s service vehicle to a warehouse, the service vehicle
              is the source location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e86 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e89 ">
              <p>The status of the return order. Available values are:</p>
              <ul>
                <li>Draft</li>
                <li>Submitted</li>
                <li>Approved</li>
                <li>Canceled</li>
                <li>Closed</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Return Order Line Item

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147700e287">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147700e290">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The asset associated with the return order line item. One or more
              of the following fields must be completed: Asset, Order Product,
              Product, Product Item, and Product Request Line Item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">Notes or context about the return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The location where the items are being returned to. For example,
              if the return order tracks the return of products from a mobile
              worker’s van to a warehouse, the warehouse is the destination
              location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The order product associated with the return order line item. One
              or more of the following fields must be completed: Asset, Order
              Product, Product, Product Item, and Product Request Line
              Item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Processing Plan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">
              <p>Indicates the preferred fate of the items following their return.
                Available values are:</p>
              <ul>
                <li>Repair—Repair the items and return them to the owner</li>
                <li>Discard—Discard the items</li>
                <li>Salvage—Salvage the items’ working components</li>
                <li>Restock—Return the items to your inventory</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The product item representing the location of the product at the
              start of the return. One or more of the following fields must be
              completed: Asset, Order Product, Product, Product Item, and Product
              Request Line Item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Product Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The product item associated with the return order line item. One
              or more of the following fields must be completed: Asset, Order
              Product, Product, Product Item, and Product Request Line
              Item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Product Request Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The product request line item associated with the return order
              line item. One or more of the following fields must be completed:
              Asset, Order Product, Product, Product Item, and Product Request
              Line Item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Product Service Campaign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The product service campaign associated with the return
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Product Service Campaign Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The product service campaign item associated with the return
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Quantity Returned</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The quantity of items being returned. If multiple types of
              products are being returned, track each product in a different
              return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Quantity Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">Units of the returned items, for example, kilograms or liters.
              Quantity Unit of Measure picklist values are inherited from the
              Quantity Unit of Measure field on products.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Reason for Return</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">
              <p>The reason the items are being returned. Available values are:</p>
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
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Repayment Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">
              <p>The method used to reimburse the customer or owner for the items
                being returned. Available values are:</p>
              <ul>
                <li>Replace—The items are replaced</li>
                <li>Refund—The items are returned and the owner is refunded</li>
                <li>Credit—The items are returned and the owner receives credit
                  for them</li>
                <li>Return—The items are returned to the owner, for example,
                  after repairs</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Return Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The return order that the return order line item belongs
              to.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Return Order Line Item Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">(Read only) Autogenerated number that identifies the return order
              line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e287 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147700e290 ">The items’ location at the start of the return or repair. For
              example, if the return order tracks the return of products from a
              mobile worker’s service vehicle to a warehouse, the service vehicle
              is the source location.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Track Customer Returns in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_return_orders.htm&release=264.0.0&type=5 "return orders to facilitate the return and repair of items that were sold to customers or supplied to field service workers.")
- [Guidelines for Tracking Customer Returns](https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&release=264.0.0&type=5 "Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.")