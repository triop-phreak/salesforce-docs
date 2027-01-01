---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e4de477e07e500c242acc2e0be8fbe8a3a127e7eb57817b7ea20f9af97d810
title: Create a Van Sales Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_create_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31fbe28cb33684791125c6638ac265d9f62925273aa46b3efe2d21f4b47dbad7
description: During a visit, place a van sales order, deliver the products from the truck inventory during the same visit, or pick up the returns from the store. Place an order as you would in Retail Execution. The app helps you capture fast orders, mark order suggestions, and scan for products.
products:
  - Consumer Goods
release: "264"
---
# Create a Van Sales Order

During a visit, place a van sales order, deliver the products from the truck inventory during the same visit, or pick up the returns from the store. Place an order as you would in Retail Execution. The app helps you capture fast orders, mark order suggestions, and scan for products.

### Required Editions

There must be at least one tour and one visit for the tour in progress.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26674e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26674e48 ">To create a van sales order:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26674e48 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>
          </tr>
        </tbody>
      </table>

1. On the Delivery Cockpit, tap **Create New Order** on the Orders card.
2. Select an order template.
    
    The app shows the order items.
3. Select a product from the list of products.
    
    The app shows the details such as the product description, number, quantity, and discount details.
4. To search for a product, use the search bar at the top of the order page.
    
    Tap the respective tabs to view All, Basket, Promotion, New, History, or Out of Stock products.
5. To filter the products (for example, Category), use the ![filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_retail_filter_icon.png)icon.
6. Add the product quantities and tap **Calculate**.
    
    You can order only the products with available stock (stock value greater than 0 for the product) in the current truck inventory based on the order inventory, assortment, and listing configurations.
7. After recalculation, you can review, sign, and release the order.