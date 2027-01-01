---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a498fa21c0a25618ddd188aea006fd7b6f309d92f32fb9089c26fc46db808e8a
title: Review and Manage Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_review_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fd1654e7d4d8d6daada6a8c1aa788c1074f24c48e36b0a3c0dbf7e93597ba51
description: On the Orders card, you can review and track the list of existing van sales orders for the visit.
products:
  - Consumer Goods
release: "264"
---
# Review and Manage Orders

On the Orders card, you can review and track the list of existing van sales orders for the visit.

### Required Editions

You must have at least one tour with a visit in progress.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34464e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34464e48 ">To view orders on the orders card:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34464e48 ">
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

1. On the Driver Cockpit, select a tour.
2. On the Tour Cockpit, select a visit.
    
    On the Orders card, you can view the recent orders related to the tour with order details such as status, delivery date, order template, and order value.
3. To place an order, tap **Open** from the context menu for the order. Alternatively, you can directly tap on the order.
4. To cancel an order, tap **Cancel** from the context menu for the order.
5. To delete a draft order, tap **Delete** from the context menu for the order.
6. To create a copy of an order, tap **Copy** from the context menu for the order.
7. To create an order, tap **Create New Order**.
    
    The Create New Order button is shown only when the visit is in progress.
8. To view the list of all orders associated with the tour, tap **All Orders**.
    
    The Order Overview page shows a list of all orders for the customer, including canceled and completed orders. The duration of orders (in days) is based on the sync configuration done by the admin.
9. To view the order details such as order items, notes, and order header, tap an order. Alternatively, you can tap **Open** from the context menu of an order.
10. Modify the order item quantities if necessary.