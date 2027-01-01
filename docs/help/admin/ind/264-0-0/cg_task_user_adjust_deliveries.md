---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 665d3d7b8ddeca8961bf5dbb1bf248b50c8b2ded1db800645bf339817ba2765a
title: Adjust Deliveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_adjust_deliveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_adjust_deliveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54165d96f2b281a9671d5f0549b863470dd7282a4501d899cfedfcf266858ac5
description: Adjust the product quantities if a customer wants more or less or doesn't have enough money to pay for the full delivery.
products:
  - Consumer Goods
release: "264"
---
# Adjust Deliveries

Adjust the product quantities if a customer wants more or less or doesn't have enough money to pay for the full delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32947e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32947e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32947e60 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile
                App</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that the tour and the visit are in progress, and the start-of-the-day activities are complete.

- You can adjust the product quantities only if your admin has configured it in the order item template. You can only increase, only decrease, or increase or decrease the quantity, depending on the settings set by your admin in Order Item Template on the Consumer Goods Cloud desktop app. When quantity changes aren't allowed, a warning message appears and resets the quantity to the original quantity.
- Selecting a modification reason can be required, depending on the configurations by your admin in Order Template and Order Item Template.
- You can make edits to the customer's purchase number or header discount, depending on the configurations in Order Template.
- You won't see the calculate button when your admin has set the order for base price calculation or Penny Perfect Pricing calculation in edit mode.
- You can collect partial payment and select the payment modification reason depending on the configurations by your admin in Order Template.

To adjust deliveries:

1. On the Delivery Cockpit, tap a delivery document from the Delivery Documents card.
2. On the Items tab, adjust the product quantities. Change the quantity of the main unit of measure directly in the product list. And if needed, change the quantity for additional units of measures in the details area.
3. If needed, choose a modification reason for the quantity changes.
4. Tap **Header** to review the document information, document value, and product details.
5. If the customer is paying in cash, choose Payment Collected? to **Yes**.
    
    You can skip this step if the customer isn’t paying in cash.
6. Provide the amount paid by the customer.
7. Click **Calculate** if you see the calculate button for the order.
8. To view the draft invoice, tap **Preview**.
    
    You can preview the invoice. The app adds a watermark to the generated PDF that shows the invoice as a draft document.
9. Tap **Release** and then tap **Sign Now** to add the signatures.
10. Tap **Confirm** and then tap **Release**.

#### See Also

- [Configurations for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&language=en_US)