---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c209f8cb62a3b8c4c1c8c531b7fd39c1228d4d7130c9c7599f929a0f2fec03d4
title: Delivery Cockpit on the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_deliver_cockppit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_deliver_cockppit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412d87fdc41861a8516600b2392892e7d4558967c9dedfcbc55fec524730c525
description: Use the Delivery Cockpit to view the visit summary, review customer and order history, and create van sales orders.
products:
  - Consumer Goods
release: "264"
---
# Delivery Cockpit on the Consumer Goods Offline Mobile App

Use the Delivery Cockpit to view the visit summary, review customer and order history, and create van sales orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Use these cards on the Delivery Cockpit for delivery execution:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.959752321981426%">
          <col style="width:69.04024767801857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20861e69">Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20861e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e69 ">Visit Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e72 ">
              <p>View visit details such as status, planned date and time or actual date and
                time, and planned or actual duration.</p>
              <p style="margin-bottom:0;">To start a visit, use <strong class="uicontrol">Start
                  Visit</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e69 ">Customer Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e72 ">
              <p>Review key information about the store and the contact such as store name,
                address, priority, store image, phone, and mobile number of the store contact.
              </p>
              <p>This card is similar to the Customer Details card on the Store
                Cockpit.</p>
              <p>To send an email to the customer, tap <strong class="uicontrol">Send
                  Email</strong>.</p>
              <p>Tap <strong class="uicontrol">Show Details</strong>:</p>
              <ul>
                <li>To view the customer name, address, email and communication details, customer
                  classification type, status, geographical location, and trade org details on the
                  Main tab.</li>

                <li>To view these details on the remaining tabs:<ul>
                    <li>Store location on the map</li>

                    <li>Operating hours of the store</li>

                    <li>Contact details of key store employees</li>

                    <li>Sales report comparing sales for the previous and current years</li>

                    <li>Existing Point Of Sale (POS). You can also assign new POS machines</li>

                    <li>Details of visits to the store</li>

                    <li>Roles, relations, listing classification, and store images</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e69 ">Orders</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20861e72 ">
              <p>View the list of recent orders for the customer with order details such as
                status, order date, order template, and order value.&nbsp;</p>
              <p>To create van sales orders
                and return orders during a visit, tap <strong class="uicontrol">Create New
                  Order</strong>.</p>
              <p>To see the list of all orders (including completed
                orders), tap <strong class="uicontrol">All Orders</strong>. For orders you can view these
                attributes:</p>
              <ul>
                <li>Order name</li>

                <li>Order status and responsible user</li>

                <li>Order values, order template name, and order date</li>

              </ul>
              <p>Tap an order to view the list of items, notes, and order header.</p>
              <p>To place an
                order, tap the <strong class="uicontrol">Open</strong> option in the context menu for the
                order.</p>
              <p>To cancel an order, tap the <strong class="uicontrol">Cancel</strong> option in
                the context menu for the order.</p>
              <p>To delete an order, tap the
                <strong class="uicontrol">Delete</strong> option in the context menu for the order (only
                applicable to draft orders).
              </p>
              <p style="margin-bottom:0;">To create a copy of an order, tap the
                <strong class="uicontrol">Copy</strong> option in the context menu for the
                order.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The Start Visit button on the delivery cockpit begins the visit. The app tracks your location and start time depending on the Location Capture at Start and Capture Proceeding Time configurations on the Visit Template object set by the admin.

The End Visit button on the delivery cockpit is shown for in-progress visits to end a visit. The end visit captures your visit completion location and end time depending on the Location Capture at Complete and Capture Proceeding Time configurations on the Visit Template object set by the admin.

- **[Start a Van Sales Visit (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_start_visit.htm&release=264.0.0&type=5)**  
    Before you leave the warehouse and start a visit, complete all the Start Tour Activities. Until these activities are completed, all visits assigned to the tour are in read-only mode. Also, you can have only one visit in progress across multiple tours.
- **[Review and Manage Orders](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_orders.htm&release=264.0.0&type=5)**  
    On the Orders card, you can review and track the list of existing van sales orders for the visit.
- **[Create a Van Sales Order](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_orders.htm&release=264.0.0&type=5)**  
    During a visit, place a van sales order, deliver the products from the truck inventory during the same visit, or pick up the returns from the store. Place an order as you would in Retail Execution. The app helps you capture fast orders, mark order suggestions, and scan for products.
- **[Add Products or Scan Products for Van Sales Orders](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_products_vansales.htm&release=264.0.0&type=5)**  
    You can include new products for van sales orders.
- **[Finalize Van Sales Order and Print Invoice](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_finalize_order_and_printinvoice.htm&release=264.0.0&type=5)**  
    Review the order items and notes, preview the invoice, sign and release the order, and print or share the invoice.
- **[End a Visit](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_end_visit.htm&release=264.0.0&type=5)**  
    Complete a visit after you finish all van sales orders, return orders, and other visit activities.
- **[Cancel a Visit](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_offline_app_cancel_visit.htm&release=264.0.0&type=5)**  
    Cancel a scheduled visit from the Consumer Goods Cloud mobile app on your device when external factors such as bad traffic, damaged or stolen inventories, payment issues, or store-related constraints that prevent its completion. This improves operational efficiency and provides accurate, real-time data through visit cancellations.
- **[Cancel an Order](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_cancel_order.htm&release=264.0.0&type=5)**  
    Cancel an order from the Consumer Goods Cloud mobile app on your device when you can’t complete the order due to payment, logistic, or inventory issues.