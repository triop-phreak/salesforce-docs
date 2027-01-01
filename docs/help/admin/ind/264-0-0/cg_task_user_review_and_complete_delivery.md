---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e3ca36d370f031e9e9ea061f17c8b8f70f29ad810ac1ca2f93752a3fb82a9c5
title: Review and Complete a Delivery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_review_and_complete_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_and_complete_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c6d2a3e1d16c9a87257d55bbe735a235e7b7147a87c1ef941cd8d9b07614840
description: Use delivery documents to directly deliver pre-ordered products to the customer during a tour visit.
products:
  - Consumer Goods
release: "264"
---
# Review and Complete a Delivery

Use delivery documents to directly deliver pre-ordered products to the customer during a tour visit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6832e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6832e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6832e60 ">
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

1. On the Delivery Cockpit, tap a document of type delivery from the Delivery Documents card.
    
    You can view the Items, Notes, and Header tabs on the Delivery page.
2. On the Items tab, review the list of products with preordered quantities that you must deliver as part of this delivery.
    
    Products are grouped at brand level and you can’t modify the product quantities. You can search products based on Product Name, Product Number, or GTIN.
3. Tap a product.
    
    In the details section, you can view product details such as product number, product type (standard, free goods, or more), and available inventory on the truck in sales unit. You can view the delivery ‌quantities for the product in multiple units of measure.
4. Tap **Notes** to review specific information (for example, delivery gate, loading location, or information on canceled products) about this delivery.
    
    The delivery notes are integrated from an external system and you can’t edit the delivery notes.
5. Tap **Header** to review document information such as
    - Delivery Details – Document name, type, date, transaction type, invoice number, customer number, customer purchase number, tour and document status.
    - Document Value - gross, total value, and header discount
    - Product Details - Total shipped and returned products
    - Option to print and release the document
6. Based on your document transaction type, select **Payment Collected?**
    
    If the store is a cash customer, you must get money for the delivery. Your admin must set up the Document Transaction Type field as Delivery Cash Invoice for the document. In this scenario, if you don’t select the Payment Collected? switch, the app shows an error message and doesn’t release the document.
7. To view the draft invoice, tap **Preview**.
    
    You can preview the cash or credit invoice. The app adds a watermark to the generated PDF that shows the invoice as a draft document.
8. Tap **Release** and then tap **Sign Now** to add the signatures.
9. Tap **Confirm** and then tap **Release**.

The delivery document status changes to Released. The invoice number is generated and added to the invoice. You can print or share the cash or credit invoice. Post sync, ‌corresponding product, and cash inventories are adjusted in Salesforce (Consumer Goods Cloud desktop app). Salesforce creates corresponding withdrawal transactions for the products and updates the inventory balances. See [Inventory Tracking for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&type=5&language=en_US). The final invoice is stored as a PDF attachment to the order on the Consumer Goods Cloud desktop app.