---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5d8caf920f692f5f385c3032d0339ffdc1bc6ad142eb28f452855154f44548a
title: Editing and Deletion Limitations for Orders and Reduction Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/order_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.order_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b355b712f288a9d4c4a6d4320d5cb1582ec179d11eeaa720a07fce0e5874b7c
description: Some fields aren’t editable after an order is created. Others aren’t editable after an order has been reduced.
products:
  - Sales Cloud
release: "264"
---
# Editing and Deletion Limitations for Orders and Reduction Orders

Some fields aren’t editable after an order is created. Others aren’t editable after an order has been reduced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Reduction
              orders are available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59293e89">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">To edit an order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">Edit on orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">To edit an activated order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">Edit Activated Orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">To delete an order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59293e89 ">Delete on orders</td>

        </tr>
      </tbody>
    </table>

- In Salesforce Classic, you can’t edit the status category of an order or reduction order from Draft to Activated or vice versa. The status field is updated based on other processes. For example, when you click **Activate**, the status category is changed from Draft to Activated. The status picklist values sometimes differ depending on your Salesforce admin’s settings.
- In Lightning Experience, Status picklist values aren’t filtered based on an order’s status, so all status values appear in the picklist.
- After an order is created, you can change its Account field only when the following conditions are true.
    - The order is in Draft status.
    - If the order has an associated contract, that contract is associated with the new account.
- After an order is created, you can change its Contract field only when the following conditions are true.
    - The order is in Draft status.
    - The account associated with the order is the same as the account associated with the new contract.
    - The currency associated with the order is the same as the currency associated with the new contract.
    - If the order has an associated price book, that price book is associated with the new contract.
- After a price book is assigned to an order, you can’t change or remove the price book assignment.
- If an order has an associated reduction order, you can’t edit the order’s end date.
- Before you delete an activated order or reduction order, deactivate it. And before you deactivate the order, deactivate and delete any associated reduction orders.
- Only the order owners, account owners, contract owners, and Salesforce admins can delete related orders.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note When you delete a contract, all related orders, notes, attachments, events, tasks, history, and approval requests are deleted. Associated accounts aren’t deleted with the contract. The deleted contract is moved to the Recycle Bin. If you restore the contract, its related items are also restored.

#### See Also

- [Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.orderreduction_overview.htm&release=264.0.0&type=5 "Use reduction orders to track requests to reduce, return, deactivate, or disable a customer’s products or services.")
- [Guidelines for Creating Orders](https://help.salesforce.com/s/articleView?id=sales.order_create.htm&release=264.0.0&type=5 "When you’re creating orders, make sure that you follow key guidelines.")
- [Orders](https://help.salesforce.com/s/articleView?id=sales.order_overview.htm&release=264.0.0&type=5 "Use orders to track your customers’ requests for products and services.")