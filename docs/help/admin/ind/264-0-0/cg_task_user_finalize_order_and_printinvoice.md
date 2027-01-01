---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd5dc6100e67dd06ea140229d4ef044235cf496db6d9b6999e432c1489638e5a
title: Finalize Van Sales Order and Print Invoice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_finalize_order_and_printinvoice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_finalize_order_and_printinvoice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73cb5c12d1fafeb774379a97f3eed10c34925116af2b9c845cdbcfcde9f5b893
description: Review the order items and notes, preview the invoice, sign and release the order, and print or share the invoice.
products:
  - Consumer Goods
release: "264"
---
# Finalize Van Sales Order and Print Invoice

Review the order items and notes, preview the invoice, sign and release the order, and print or share the invoice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32600e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32600e66 ">To finalize the order and print the order invoice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32600e66 ">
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

1. On the Delivery Cockpit, select a van sales order that hasn't been released.
2. On the Order page, review the product quantities in the Items tab.
3. To review existing order notes by the supervisor or admin, tap **Notes**. You can also add a note for the supervisor.
4. To review the order header details, tap **Header** and select **Payment Collected?** for cash orders.
5. To view the draft invoice, tap **Preview**.
    
    You can preview the cash invoice. The system adds a watermark in the generated PDF that indicates the invoice as a draft document.
6. Tap **Release** and then tap **Submit**. Alternatively, tap **Sign Now** to add the signature. Tap **Confirm** and then tap **Complete**.

- The order status changes to Released.
- After releasing an order, you can print or share the cash invoice.