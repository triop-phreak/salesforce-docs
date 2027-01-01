---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce3b2b1422bbcc2d78ea0428eb526eade52300ebe6bb4e5928c85d7521f7e835
title: How Inventory Information is Represented in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_Inventory_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_Inventory_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98bc1e349fc207d8c17019af44d8bf7538029e0a8f64f508e4b43108b9021704
description: Track the entire lifecycle of your inventory and increase the traceability of inventory stock and movement by using objects in Manufacturing Cloud.
products:
  - Manufacturing
release: "264"
---
# How Inventory Information is Represented in Manufacturing Cloud

Track the entire lifecycle of your inventory and increase the traceability of inventory stock and movement by using objects in Manufacturing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Review the objects that can be used to store the required inventory information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100959e75">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100959e78">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to model the stock-keeping units it sells.</p>
              <p style="margin-bottom:0;">A product has a commercial value and can be sold to a customer.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track the quantity of a product at a particular inventory
                location.</p>
              <p style="margin-bottom:0;">Product item records represent your inventory. A product item is associated with
                an inventory location, such as a warehouse or a distribution lot, and a
                product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Item records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track when a product is consumed, replenished, adjusted,
                or transferred.</p>
              <p style="margin-bottom:0;">Product item transactions represent actions taken on a product item. Product item
                transactions are auto-generated records that specify the quantity of products
                impacted by the action.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Item Transaction records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track product shipments that have been ordered or
                requested.</p>
              <p style="margin-bottom:0;">A product request represents a product shipment that’s requested, and can include
                one or more products. A product request line item is each product that’s requested
                as a part of a product request.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Request and Product Request Line Item records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track the transfer or the movement of a product item
                between two inventory locations.</p>
              <p style="margin-bottom:0;">A product transfer record represents a transfer of one or more product items from
                a particular location to another. Product transfers track the destination and
                source locations, the quantity of products sent, and the details of the shipment.
                A product transfer state represents an action taken to associate a serialized
                product with a product transfer. The new state is a result of the action. A
                product transfer state record is created when serialized products are attached to
                the product transfer.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Transfer and Product Transfer State records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track a movement of inventory, such as a transfer,
                disbursement, adjustment, or return, and relate the product transfers or
                disbursements that make up that movement.</p>
              <p style="margin-bottom:0;">An inventory operation record represents such a movement. It captures the source
                location, destination location, and operation type (Transfer, Transfer In,
                Transfer Out, Disbursement, Adjustment, or Return) shared across the movement.
                Users can relate one or more product transfer or product disbursement records to
                the inventory operation from its Related tab, to capture item-level detail such as
                the product, quantity, batch, and status.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Inventory Operation records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track a product item while it’s in transit between two
                inventory locations.</p>
              <p style="margin-bottom:0;">A shipment represents the transport of one or more inventory units. A shipment
                record stores the source and destination locations of a product shipment, its
                tracking details, and more. A shipment item record represents a product that’s
                included in a shipment.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Shipment and Shipment Line Item records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track the product items required to complete a work
                order.</p>
              <p style="margin-bottom:0;">A product required record represents the quantity of a specific product that’s
                required to complete a work order or work order line item.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Required records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track products consumed to complete a work order. It also wants to track
                the products’ state after being consumed.</p>
              <p style="margin-bottom:0;">A product consumed record represents the product used to complete a work order or work order line
                item. A product consumed state record represents the new state of the product
                after it’s consumed.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Product Consumed and Product Consumed State records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track the repair, return, or recall of product items. It
                wants to track the price adjusted in lieu of the returned product items.</p>
              <p style="margin-bottom:0;">A return order represents one or more products being returned. A return order
                line item represents the quantity of each product in the return order. Return
                order line item records specify the processing plan for the returned items, the
                source and destination of the returned items, the reason for return, and more. A
                return order item adjustment represents a price adjustment for a returned
                product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Return Order, Return Order Line Item, and Return Order Item Adjustment
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e75 ">
              <p>A manufacturer wants to track the serial number of each product in an inventory at a particular
                location. They also want to track the status of a serialized product.</p>
              <p style="margin-bottom:0;">A serialized product represents a product with a serial number in an inventory. If the associated
                product record was marked as serialized, you can associate the serial numbers with
                the product item to identify how many units of each serialized product are
                available at a specific location. A serialized product transaction represents a
                change in the state of a serialized product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100959e78 ">Create Serialized Product and Serialized Product Transactions records.</td>

          </tr>
        </tbody>
      </table>