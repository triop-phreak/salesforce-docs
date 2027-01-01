---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a532cc6b2516a67ad9129a0f0751cf3de46bc09c38bd069571adb21584f5a9c1
title: Objects Used by Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_objects_used_by_order_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_objects_used_by_order_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fb7a02b084a237ffc8a537900b3d62251a8318cb1993d23b9b85debd0442ce5
description: Order Management objects, together with existing objects, represent the elements of an order as it progresses through its lifecycle.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Objects Used by Order Management

Order Management objects, together with existing objects, represent the elements of an order as it progresses through its lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Order Management uses these object types to represent data in the order workflow. Some of them are standard Salesforce objects, and some are available only in orgs with an Order Management license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:14.285714285714285%">
          <col style="width:57.14285714285714%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39266e60">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39266e63">Requires Order Management License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39266e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Account (Person Account)</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">When using Person Accounts, an account of the Person Account record type
              represents an individual shopper. When not using Person Accounts, a standard account
              and contact together represent an individual shopper. A business account buyer or
              shopper always has a standard account and a contact.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Card Payment Method</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A credit card or debit card.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Contact</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">When not using Person Accounts, a standard account and contact together
              represent an individual shopper. When using Person Accounts, contacts aren’t used
              for individual shoppers. A business account buyer or shopper always has a standard
              account and a contact.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Credit Memo</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An amount to be refunded after an invoice has been generated. Associated with
              one or more change orders.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Credit Memo Line</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A portion of the amount of a credit memo. One credit memo line can represent
              the full amount of a credit memo.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Digital Wallet</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A digital payment method.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Fulfillment Order</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A fulfillment request or shipper’s instruction that can be sent to a
              fulfillment location. Represents a group of products and delivery charges on a
              single order that have the same fulfillment location, delivery method, and
              recipient. They can be included in one shipment or split into multiple shipments. A
              fulfillment order is associated with one order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Fulfillment Order Product</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A product or delivery charge associated with a fulfillment order. Associated
              with one order product summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Fulfillment Order Product Adjustment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A price adjustment on a fulfillment order product, usually a discount.
              Associated with one order product adjustment summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Fulfillment Order Product Tax</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The tax on a fulfillment order product or fulfillment order product adjustment.
              Associated with an order product tax summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Invoice</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An amount to be paid. Associated with one fulfillment order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Invoice Line</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A portion of the amount of an invoice. One invoice line can represent the full
              amount of an invoice.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Location</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A location that fulfills orders, such as a warehouse or retail store.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Location Group</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A group of inventory locations. You can define location groups according to the
              logic of your business needs. For example, a location group can represent the
              warehouses in a geographic region, or it can include the fulfillment centers
              associated with a particular online storefront.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Location Group Assignment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Represents the relationship between a location and a location group that
              includes it. You can assign a location to multiple location groups, in which case
              there’s one location group assignment for each location group that it’s assigned
              to.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An original order or a change to an order, such as a return or cancellation.
              It’s associated with one order summary, which represents the current state of an
              order. The values on order records don’t usually change. In Order Management, you
              usually interact with order summaries instead of orders.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Adjustment Group</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Defines a related set of price adjustments to order products on one order. In
              Order Management, you usually interact with order adjustment group summaries instead
              of order adjustment groups.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Adjustment Group Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Defines a related set of price adjustments on order product summaries belonging
              to one order summary. The integration with Salesforce B2C Commerce assigns an order
              adjustment group summary for each storefront promotion to the adjustments that
              belong to that
              promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Delivery Group</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Defines a group of order products belonging to one order to be fulfilled using
              the same delivery method and delivered to the same recipient. In Order Management,
              you usually interact with order delivery group summaries instead of order delivery
              groups.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Delivery Group Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Defines a group of order product summaries belonging to one order summary to be
              fulfilled using the same delivery method and delivered to the same recipient. An
              order delivery group summary is used to create one or more fulfillment
              orders.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Delivery Method</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Order Management uses an order delivery method record together with a product
              record to represent a delivery method. The product record is added to an order to
              represent a charge for that delivery method.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Payment Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Represents one or more payments that use the same payment method and are
              associated with the same order summary. The order payment summary’s values are the
              sums of the values of the included payments. Unlike most summary objects, there’s no
              corresponding Order Payment object.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An original product on an order. It can also represent a charge, such as a
              delivery charge. With an order product summary change, it can also represent a
              change to a product on an order, such as a return or cancellation. In Order
              Management, you usually interact with order product summaries instead of order
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Adjustment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An adjustment to the price of an order product, usually a discount. However, in
              Order Management, you typically interact with order product adjustment summaries
              instead of order product adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Adjustment Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An adjustment to the price of an order product summary, usually a
              discount.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The current state of a product in an order summary. The summary tracks status
              by quantity. For example, the summary could show an ordered quantity of 3, canceled
              quantity of 1, and fulfilled quantity of 2. The summary is associated with an
              original order product and any order product summary changes that apply to it, such
              as returns or cancellations.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Summary Change</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Data related to a change to an order product summary, such as a return or
              cancellation. It’s associated with an order product summary and an order
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Tax</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The tax on an order product. However, in Order Management, you usually interact
              with order product tax summaries instead of order product taxes.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Product Tax Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The current state of tax on an order product summary or order product
              adjustment summary. Multiple order product tax summaries can apply to one order
              product summary or order product adjustment summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Represents the current properties and state of an order, including fulfillment
              information. The summary is associated with one order that represents the original
              order. The order summary’s values are the sums of the values in the original order
              and any subsequent orders representing changes, such as returns or
              cancellations.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Order Summary Routing Schedule</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Represents an attempt to route an order summary to one or more inventory
              locations for fulfillment. You can use it to schedule future attempts and to record
              completed attempts.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A single payment capture or sale.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Authorization</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A single payment authorization.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Credit</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Tracks the amount of money returned to the customer. The return can be a store
              credit, a gift card, or another type of credit. It's linked to the original payment
              record and includes the total credit amount issued. </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Credit Line Payment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A payment credit line payment.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Credit Transaction</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A payment credit transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Gateway</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A connection to an external payment gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Gateway Log</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A record of information exchanged between the Salesforce payments platform and
              an external payment gateway. It can also store data from external payment
              entities.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Gateway Provider</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Used internally by the payment gateway connection.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Group </td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A group of payment transactions that have been processed for an order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Line Invoice</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A payment allocated to or unallocated from an invoice.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Payment Method</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A payment method, such as credit card, cash, or digital wallet.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Pending Order Summary</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An intermediate storage for B2C order details that are being processed by High
              Scale Orders. Order details are then processed and converted into an OrderSummary
              object and related entities.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Person Account</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">An individual shopper account.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Price Book Entry</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">
              <p>The price of a product in a price book. Order Management doesn’t use this
                object, but because order products require them, it creates dummy price book entry
                records. When you create products to represent delivery methods, you must also add
                dummy price book entry records.</p>
              <p style="margin-bottom:0;">If the Optional Price Books feature is enabled,
                Order Management doesn’t create price book entry records, and delivery method
                products don’t require them.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Process Exception</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">Represents an unexpected problem with a business process, such as payment
              capture.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Product</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A product that a merchant sells or has sold. A product is also used to
              represent delivery charges for one or more order delivery methods.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Refund</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A single refund transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Refund Line</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A portion of a refund that has been applied to or unapplied from a payment. One
              refund line can represent the full amount of a refund.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Return Order</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The return of order products. It’s associated with one order summary.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Return Order Line Item</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A specific order product that is associated with a return order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Return Order Item Adjustment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A price adjustment on a return order line item.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Return Order Item Tax</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">The tax on a return order line item or a return order item adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Sales Channel</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A source of orders, such as a web storefront, physical store, marketplace, or
              mobile app. If you use Salesforce B2C Commerce, we recommend creating a sales
              channel record for each site in your B2C Commerce implementation.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Shipment</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">
              <p>A single package that is associated with one fulfillment order. </p>
              <p style="margin-bottom:0;">The Shipment
                object is also available with Field Service. However, it’s associated only with a
                fulfillment order in Order Management orgs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Shipment Item</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/checkmark_16x16.png" alt="Checkmark"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A product included in a shipment that is associated with one fulfillment order
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e60 ">Web Store</td>

            <td data-label="Requires Order Management License" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e63 ">Requires the B2B Commerce license</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39266e66 ">A source of orders, usually for B2B orders.</td>

          </tr>
        </tbody>
      </table>