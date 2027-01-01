---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46cb45ae766edd3e264044c06dfd6beaf93c492a47fe9a3d8ee5c27c99325443
title: How Are Inventory Records Represented in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_manage_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_manage_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d742d3ec70709645b578a3c6cc2335de0f3ba053894e016c506a1dd23ac193
description: Explore the different objects you can use to manage inventory with Automotive Cloud.
products:
  - Automotive
release: "264"
---
# How Are Inventory Records Represented in Automotive Cloud

Explore the different objects you can use to manage inventory with Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:75%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131453e62">Requirement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131453e65">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to manage all locations that are related to a specific dealer group, such
              as showrooms, storage locations, and warehouses.</p>
            <p style="margin-bottom:0;">Associated locations represent the relation of a single account with multiple
              locations.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Associated Location records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track each product at a specific inventory location and the quantity
              of the product at that location.</p>
            <p style="margin-bottom:0;">Product items represent your inventory. Each product item is linked to a storage location,
              such as a dealer lot or warehouse, and to a specific product.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Item records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track when an item is shipped from a specific location to another.
              They want to capture the source and destination location along with details of the
              transaction such as the number of units shipped, the status of the transfer, and the number
              of units received.</p>
            <p style="margin-bottom:0;">Product transfers track the transfer of product items between inventory locations. Product
              transfer state refers to an action taken to associate a serialized product to a product
              transfer and indicates the action done to the serialized product. The new state is a result
              of the action. The product transfer state is created when serialized products are related to
              the product transfer.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Transfer and Product Transfer State records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track the exact quantity of a product whenever there’s a change in
              stock. The company is interested in tracking actions such as replenishment, consumption, or
              quantity adjustment of items at a particular location.</p>
            <p style="margin-bottom:0;">Product item transactions describe actions performed on a product item. They’re
              auto-generated records that help you track when a product item is replenished, consumed, or
              adjusted.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Item Transaction records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track each serial number of parts, such as engines, brakes, or
              suspensions at a particular location. They also want to track each vehicle as a serialized
              product where the vehicle identification number matches the serial number. And when the
              vehicle is sold to a customer, the asset serial number matches the serialized product’s
              serial number.</p>
            <p style="margin-bottom:0;">If the associated Product record was marked as Serialized, you can associate the serial
              numbers with the Product Item to identify how many units of each serialized product are
              available at a specific location.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Serialized Product and Serialized Product Transaction records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track a product request when a shipment is requested from a specific
              location, and needs visibility into each item in the request. </p>
            <p style="margin-bottom:0;">Product requests represent a part or parts ordered. Product request line items are
              subdivisions of a product request. Each line item is associated with a specific product
              being requested. For example if a dealer doesn’t have a specific part that the customer
              wants to purchase, the dealer can request that part from another dealer location where
              inventory is available.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Request and Product Request Line Item records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track the specific products that are required to fulfill a work
              order request. For each work order, the products required would vary.</p>
            <p style="margin-bottom:0;">A product
              required record represents the quantity of a specific product that’s required to complete a
              work order or work order line item.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Required records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track products consumed to complete a work order. It also wants
              to track the products’ state after being consumed.</p>
            <p style="margin-bottom:0;">A product consumed record
              represents the product used to complete a work order or work order line item. A product
              consumed state record represents the new state of the product after it’s
              consumed.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Consumed and Product Consumed State records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track a product item while it’s in transit between two inventory
              locations.</p>
            <p style="margin-bottom:0;">A shipment represents the transport of one or more inventory units. A
              shipment record stores the source and destination locations of a product shipment, its
              tracking details, and more. A shipment item record represents a product that’s included in a
              shipment.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Shipment and Shipment Line Item records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to track the repair, return, or recall of product items so that
              they can monitor the movement of returned items and price changes.</p>
            <p style="margin-bottom:0;">A return order
              represents one or more products being returned. A return order line item represents the
              quantity of each product in the return order . Return order line item records specify the
              processing plan for the returned items, the source and destination of the returned items,
              the reason for return, and more. A return order item adjustment represents a price
              adjustment for a returned product.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Return Order, Return Order Line Item, and Return Order Item Adjustment
            records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e62 ">
            <p>Neo Motors wants to assign the job of transferring products between locations to
              specific reps and wants to track their progress.</p>
            <p style="margin-bottom:0;">Transfer of items between locations is assigned to a specific field rep or sales
              executive. They are responsible for the fulfillment of a product shipment or transfer.
              Product Fulfillment Location associates sales reps with the inventory locations and the
              product transfers they are responsible for.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131453e65 ">Create Product Fulfillment Location records.</td>

        </tr>
      </tbody>
    </table>