---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bce08194c857cbe385a96265731f379079fc84bf0859b594f38dc306bd405e1
title: Add Products to Delivery Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_add_products_delivery_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_products_delivery_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cccf6c0d3b9a9689188a86b7f00ac02db8a3da466f2f804ed9968f3280c13fa
description: Include free stock available in the vehicle as products to an existing delivery. These products aren't part of the current delivery. You can even add products that aren’t part of the inventory.
products:
  - Consumer Goods
release: "264"
---
# Add Products to Delivery Documents

Include free stock available in the vehicle as products to an existing delivery. These products aren't part of the current delivery. You can even add products that aren’t part of the inventory.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7605e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7605e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7605e60 ">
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

- You can add a new product to a delivery document for the chosen item type only if your admin enables the Add Allowed setting in Order Item Template.
- You can add products that aren’t part of the inventory only if the inventory filter in order template is turned off by your admin. If the inventory filter is enabled, you can view and add products from Add Products only that are part of the inventory. Additionally, the order item template must have the inventory overdraft setting turned off, for you to add products that aren't part of the inventory.

To add products to a delivery document:

1. On the Delivery Cockpit, tap a delivery document from the Delivery Documents card.
2. On the Items tab, select **Add Products** from the context menu.
3. Search for a product in the product list. You can search for a product by using the product description, product code, or GTIN number on the search bar. Alternatively, you can use the advanced search filters to search for a product with various filter criteria.
    
    The Competitor Product filter on the Search page doesn’t apply to Direct Store Delivery scenarios and doesn’t filter products. Consider Inventory filter is shown only when the admin has set Consider Inventory as Yes and Inventory Filter as No in Order Template.
4. Select the product.
    
    If the product is already added, the app doesn’t add the product again. Instead, the product is highlighted on the Items tab.
5. To add the product quantity, update the product quantity on the Items tab.
    
    The app only adds the product to the order if you update the product quantity for the default or another relevant unit of measure.
6. Provide the reason type under the Quantity Difference (UoM) section and tap **back**.
    
    You can view only the actual quantity and aggregated amount for products that you add manually.

#### See Also

- [Configurations for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&language=en_US)