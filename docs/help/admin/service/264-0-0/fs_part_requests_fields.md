---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 355818cf17501cef06767c13238a0b5e9e7e15db57da8abcffe1f7f734374108
title: Product Request and Transfer Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_part_requests_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bce1ff9e1341958f30b3337e0a1d829f54f390a991661eb67a05902df3d8f5b5
description: Product requests, product request line items, product transfers, and shipments have these fields. Some fields aren’t visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Product Request and Transfer Fields

Product requests, product request line items, product transfers, and shipments have these fields. Some fields aren’t visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Product Request

Product requests represent a part or parts ordered. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e75">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The account associated with the product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The case associated with the product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Currency ISO Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">Three-letter currency code. Available only if the multicurrency feature is
              enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">Notes or context about the request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">Where the product is delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Need By Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">Date the product must be delivered by.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The owner of the product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Product Request Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">(Read Only) An auto-generated number that identifies the product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Shipment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">
              <p>The type of shipment. The picklist includes the following values, which can be customized:</p>
              <ul>
                <li>Rush</li>
                <li>Overnight</li>
                <li>Next Business Day</li>
                <li>Pick Up</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Ship To Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The physical address where the product is delivered. For example, the mailing address
              of the warehouse that is requesting the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">Where the product is at the time of the request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">
              <p>The status of the shipment. The picklist includes the following values, which can be customized:</p>
              <ul>
                <li>Draft: Finalizing the product request details.</li>
                <li>Submitted: The product request is ready for processing.</li>
                <li>Received: The department in charge of fulfilling the request is working on it.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Work Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The work order associated with the product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e75 ">Work Order Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e78 ">The work order line item associated with the product request.</td>

          </tr>
        </tbody>
      </table>

## Product Request Line Item

Product request line items are subdivisions of a product request. Each line item is associated with a specific product being requested. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e253">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e256">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The account associated with the product request line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The case associated with the product request line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">Notes and context about the request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">Where the product is delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Need By Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">Date the product must be delivered by.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Parent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The product request that the line item belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The product being requested.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Product Request Line Item Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">(Read Only) An auto-assigned number that identifies the product request line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Quantity Requested</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The amount requested.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Quantity Unit Of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">Units of the requested product; for example, kilograms or liters. Quantity Unit of
              Measure picklist values are inherited from the Quantity Unit of Measure field on
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Shipment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">
              <p>The type of shipment. The picklist includes the following values, which can be customized:</p>
              <ul>
                <li>Rush</li>
                <li>Overnight</li>
                <li>Next Business Day</li>
                <li>Pick Up</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Ship To Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The physical address where the product is delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">Where the product is at time of the request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">
              <p>The status of the shipment. The picklist includes the following values, which can be customized:</p>
              <ul>
                <li>Draft</li>
                <li>Submitted</li>
                <li>Received</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Work Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The work order associated with the product request line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e253 ">Work Order Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e256 ">The work order line item associated with the product request line item.</td>

          </tr>
        </tbody>
      </table>

## Product Transfer

Product transfers track the transfer of product items between inventory locations. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e449">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e452">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">Notes or context about the transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The location where the product is to be delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Expected Pickup Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">Date the product is expected to be picked up.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">Owner of the product transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Product Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The product associated with the product transfer. If the product is being transferred
              from outside your inventory—for example, if it’s being ordered from a
              manufacturer—enter a product name. Otherwise, we recommend entering a source product
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Product Request</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The product request associated with the product transfer. Not all transfers are
              created in response to a product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Product Request Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The product request line item associated with the product transfer. Create a separate
              transfer for each line item on a product request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Quantity Received</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">Amount of product received at the destination location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Quantity Sent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">Amount of product sent from the source location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Quantity Unit Of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The units of the product; for example, kilograms or liters. Quantity Unit of Measure
              picklist values are inherited from the Quantity Unit of Measure field on products.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Received</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">
              <p>Indicates that the product was received. To mark a product transfer received, you need
                permission to update product items. After you mark a product item received, you can’t undo
                it.</p>
              <p style="margin-bottom:0;">To find out what happens when a product transfer is marked received, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_product_transfers.htm&amp;release=264.0.0&amp;type=5" title="Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.">Guidelines for Transferring Inventory</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Received By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The contact who received the product at the destination location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Return Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The return order associated with the product transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Return Order Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The return order line item associated with the product transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Sent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">
              <p>Indicates whether the product transfer was sent. </p>
              <p style="margin-bottom:0;">This option is applicable only if
                the transfer record mode for the serialized product is Send and Receive.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Shipment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The shipment related to the product transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Shipment Expected Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The expected date of delivery, inherited from the related shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Shipment Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">
              <p>The shipment status, inherited from the related shipment. It includes the following
                values, which can be customized:</p>
              <ul>
                <li>Shipped</li>
                <li>Delivered</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Shipment Tracking Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The shipment tracking number, inherited from the related shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Shipment Tracking URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The shipment tracking URL, inherited from the related shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">The location where the product is coming from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Source Product Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">
              <p>The product item representing the stock at the source location. Enter a source product
                item if the product is being transferred from a location within your inventory, such as a
                warehouse. Specifying a source product item on a product transfer automatically updates the
                quantity at the source location to reflect the transfer.</p>
              <p style="margin-bottom:0;" dir="ltr">If the product is being
                transferred from outside your inventory—for example, if it’s being ordered from a
                manufacturer—use the Product Name field instead.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e449 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e452 ">
              <p>Status of the product transfer. It includes the following values, which can be customized:</p>
              <ul>
                <li>Ready for Pickup</li>
                <li>Completed</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Product Transfer State

Product transfer state refers to an action taken to associate a serialized product to a product transfer and indicates the action done to the serialized product. The new state is a result of the action. The product transfer state is created when serialized products are attached to the product transfer. This object has these fields.

 
| Field Name | Description |
| --- | --- |
| Action | The action that must be performed on the inventory item. |
| Product Transfer | The transfer for which this inventory transaction was requested. |
| Serialized Product | The serialized product being transferred. |
| Transfer State | The new status for the inventory item. |

## Shipment

A shipment tracks a product item while it is in transit. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e787">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114484e790">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Actual Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">Date the product was delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Delivered To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The person or entity the product was delivered too.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">Notes or context about the shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Destination Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The place the product is to be delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Expected Delivered Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">Date the product is expected to be delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Owner Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">Owner of the shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Ship From Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The place the product is coming from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Shipment Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">(Read Only) An auto-assigned number that identifies the shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Shipping Provider</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The company or person making the transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Ship To Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The address the product is to be delivered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Source Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">The address the product is shipped from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">
              <p>The status of the shipment. The picklist includes the following values, which can be customized:</p>
              <ul>
                <li>Shipped—The product is in transit.</li>
                <li>Delivered—The product is at the destination location.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Tracking Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">Tracking number for the shipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e787 ">Tracking URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114484e790 ">URL of website used for tracking the shipment.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Product Item and Inventory Fields](https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&release=264.0.0&type=5 "Product items, product item transactions, products required, and products consumed have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Location Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&release=264.0.0&type=5 "Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Return Order Fields](https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&release=264.0.0&type=5 "Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Set Up Your Field Service Inventory](https://help.salesforce.com/s/articleView?id=service.fs_set_up_parts.htm&release=264.0.0&type=5 "Track and manage the storage, request, transfer, and consumption of every item in your inventory, and ensure that your mobile workforce has the right parts in stock to do their job.")
- [Let Users Create Product Requests in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_product_requests.htm&release=264.0.0&type=5 "Let your mobile workers create product requests when they find defective parts in their vehicles or their stock runs out.")