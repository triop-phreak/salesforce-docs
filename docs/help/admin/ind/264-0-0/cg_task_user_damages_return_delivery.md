---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fba734bd582b0ad4f6f1a45f80b32b02b0bebd7fdcfb8f08439addae36cd7b80
title: Pick Up Damaged Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_damages_return_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_damages_return_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2746673e472f0314eeadd147ff5ccc8a81a2f71bc76f39cf345ed807125a114d
description: Use delivery documents to pick up damaged returns from the customer during a tour visit.
products:
  - Consumer Goods
release: "264"
---
# Pick Up Damaged Products

Use delivery documents to pick up damaged returns from the customer during a tour visit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34985e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34985e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34985e60 ">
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

1. On the Delivery Cockpit, locate the Delivery Documents card, and tap the document of type damaged return.
    
    You can view the Items, Notes, and Header tabs on the Delivery page.
2. On the Items tab, review the list of products with return quantities that you must pick up as part of this delivery.
3. Tap a product.
    
    See the product details such as product number, product type (standard, free goods, or more), and available inventory on the truck in sales unit. You can view the return ‌quantities for the product in multiple units of measure.
4. Tap **Notes** to review specific information on return products in this delivery.
    
    The delivery notes are integrated from an external system and you can’t edit the delivery notes.
5. Tap **Header** and review the document information.
6. To view the draft invoice, tap **Preview**.
    
    The app adds a watermark to the generated PDF to indicate that the invoice is a draft document.
7. To sign the document, tap **Release** and then tap **Sign Now**.
8. Tap **Confirm** and then tap **Release**.

The delivery document status changes to Released. The invoice number is generated and added to the invoice. You can print or share the invoice. Post sync, ‌corresponding product and inventories are adjusted in Salesforce (Consumer Goods Cloud desktop app). Salesforce creates corresponding addition transactions for the products and updates the inventory balances. See [Inventory Tracking for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&type=5&language=en_US). The final invoice is stored as a PDF attached to the order on the Consumer Goods Cloud desktop app.