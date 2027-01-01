---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c4acab122df016037c8b90c0db1252336dc3eaf8ebcf89f90c0db24212c3084
title: Inventory Control and Order Payments Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_inventory_control_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_inventory_control_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aa3f463c584d5fbfcd8663f9aca51825e52b3a5759dbc4dbdff03fff560eccb
description: Available objects to track and manage your inventory and order payments.
products:
  - Consumer Goods
release: "264"
---
# Inventory Control and Order Payments Key Objects

Available objects to track and manage your inventory and order payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects to manage inventories and order payments.

![Objects under Inventory Control and Order Payment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_inventorycontrol_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.69135802469136%">
          <col style="width:38.518518518518526%">
          <col style="width:36.79012345679013%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68300e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68300e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68300e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Information on customers with whom you conduct business. An account can
              be a retailer, distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Advanced Order</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Header details of an order that contains references to a visit,
              customer, order, and delivery date.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Inventory</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Inventory__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Track the quantities and flow of goods in real time by using inventory records.
              Inventory can be product stock, customer quota, or cash flow. You can assign inventory to
              tour, vehicle, users, accounts, or their combinations.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Inventory Control Document</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">
              <p>Document to support use cases:</p>
              <ul>
                <li>Pre-Order</li>
                <li>Van Sales</li>
                <li>Delivery</li>
                <li>Check-out</li>
                <li>Check-in</li>
                <li>Truck Audit</li>
                <li>Truck Transfer</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Inventory Control Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Inventory_Control_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Template to manage inventories for an order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Inventory Transaction</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Inventory_Transaction__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Transaction for every trigger that changes the inventory. Supports accurate tracking
              of distributed and offline shared inventories.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Inventory Transaction Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Inventory_Transaction_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Template that defines the transaction type (addition, withdrawal, balance, or void)
              for an inventory transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Item</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Item__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Details about an order, such as quantities, unit of measure,
              promotion, and pricing for products.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Item Inventory Transaction</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Item_Inventory_Transaction__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Junction object that contains the inventory control template and the inventory
              transaction template. Admins set up and maintain order item inventory transactions.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Item Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Item_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Template that defines the behavior of an order item.
              Examples of order item templates are standard, return, or free items.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Payment</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Payment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Payment information (gross and net amount) and payment type of an order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Payment Inventory Transaction</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Payment_Inventory_Transaction__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Association between order payment template, inventory template, and inventory
              transaction template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Payment Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Payment_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Template to define the payment methods for orders.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">
              <p>Predefined templates to create an order:</p>
              <ul>
                <li>Standard order templates</li>
                <li>Return order templates</li>
                <li>Advertising material templates</li>
              </ul>
              <p style="margin-bottom:0;">Order templates specify the basic characteristics of an order that your users
                create.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Order Template Order Payment Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Order_Template_Order_Payment_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Association between Order Template and Order Payment Template. Use this object to
              assign an order payment template to an order template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">Product2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Product details and related information, such as product parts, product
              conditions, unit of measure, product managers, and warehouses.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Tour</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Tour__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Tour details such as the date of the tour, tour notes, vehicle, and route
              details. You can create a tour from a route (van-sales tour) or independently.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">User</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e80 ">Specific business roles for a sales org. Users conduct retail activities
              based on the defined role (for example: sales rep or supervisor).</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e74 ">Vehicle</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68300e77 ">cgcloud__Vehicle__c</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_inventory_control_key_objects__vehicle" style="vertical-align:top;" headers="d68300e80 ">Details of a vehicle that carries goods from a warehouse to a retail
              store or a location.</td>

          </tr>
        </tbody>
      </table>