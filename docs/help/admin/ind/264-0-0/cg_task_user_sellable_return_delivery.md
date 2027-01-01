---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2ab2844ddafe7d9128bb5a51f9d2e58c6640c43b8e3f3f8db3084233295a18
title: Pickup Sellable Returns and Complete a Return Delivery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_sellable_return_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_sellable_return_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eedc5ce01bff683fa5802b80e4a6a73fe5be526e73eb9e72cc6ef167d78406e
description: Use delivery documents to pick up sellable returns from the customer during a tour visit.
products:
  - Consumer Goods
release: "264"
---
# Pickup Sellable Returns and Complete a Return Delivery

Use delivery documents to pick up sellable returns from the customer during a tour visit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25290e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25290e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25290e60 ">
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

Make sure that the tour and the visit are in progress, and the start-of-the-day activities are completed.

1. On the Delivery Cockpit, tap a document of type sellable return from the Delivery Documents card.
2. On the Items tab, review the list of products with return quantities that you must pickup as part of this delivery.
3. Tap a product.
    
    See the details section for product details such as product number, product type (standard, free goods, or more), and available inventory on the truck in sales unit. You can view the return ‌quantities for the product in multiple units of measure.
4. Tap **Notes** to review specific information on return or canceled products in this delivery.
    
    The delivery notes are integrated from an external system and you can’t edit the delivery notes.
5. Tap **Header** to review the document information.
6. To view the draft invoice, tap **Preview**.
    
    You can preview the invoice. The app adds a watermark to the generated PDF that shows the invoice as a draft document.
7. Tap **Release** and then tap **Sign Now** to add the signatures.
8. Tap **Confirm** and then tap **Release**.

The delivery document status changes to Released. The invoice number is generated and added to the invoice. You can print or share the invoice. Post sync, ‌corresponding product and inventories are adjusted in Salesforce ( Consumer Goods Cloud desktop app). Salesforce creates corresponding addition transactions for the products and updates the inventory balances. See [Inventory Tracking for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&type=5&language=en_US). The final invoice is stored as a PDF attachment to the order on the Consumer Goods Cloud desktop app.