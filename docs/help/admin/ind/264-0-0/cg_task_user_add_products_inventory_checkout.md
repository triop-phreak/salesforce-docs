---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aec331876788c0e8b18ed35c797d7fcc93585385f23aeab7b4506417f730700
title: Add Products during Inventory Check-Out
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_add_products_inventory_checkout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_products_inventory_checkout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e13bf332a11c2ae16da5af6b042339468943c7c04d699335bf715e842cc25eb0
description: You can include new products if the products on the truck aren’t part of the current load document.
products:
  - Consumer Goods
release: "264"
---
# Add Products during Inventory Check-Out

You can include new products if the products on the truck aren’t part of the current load document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11436e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11436e60 ">To add products during inventory check-out:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11436e60 ">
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

- To proceed with inventory check-out, you must start a tour that has at least one check-out document.
- You must be assigned as a user to the start and end warehouse.
- You can add products to a check-out document only when the tour is in Running status.
- You can’t add products when the document is Released or Canceled.

1. On the Tour Cockpit, select Check out products from the Start Tour Activities card.
2. On the Product Check Out page, select a check-out document.
3. On the Product Check Out page, tap **Add Products**. Alternatively, to scan and add products, tap **Scan Product**.
    
    If you scan the product, it’s added with a default quantity. When you scan the product more than once the scan increments the product quantity based on scanning increment configuration that the admin sets.
4. Search for a product in the product list.
    
    You can search for a product by using the product description, product code, or GTIN number on the search bar. Alternatively, you can use the advanced search filters to search for a product with various filter criteria such as
    
    - Consumer Goods Product Code
    - Description
    - GTIN
    - Product Type: Filter products based on the product type, such as Promoted, Historical, Listed, Sales Document Assortment, or Customer Selling Assortment.
    - Category
5. Select the product.
    
    If the product is already added, the system doesn’t add the product again. Instead, the product gets highlighted on the Product Check Out page.
6. Update the product quantity on the Product Check Out page.
    
    The system adds the product to the check-out document only when you update the product quantity for the default or other UoMs.
7. Provide the reason type under the Quantity Difference (UoM) section and tap **back**.
    
    You can view only the actual quantity and aggregated amount for products that you add manually or via scan product.

#### See Also

- [Considerations for Tours at Start-of-Day in Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_validations_tours_mobile_app.htm&release=264.0.0&type=5 "Keep these considerations in mind when you as a delivery driver or van sales driver carry out the start-of-the-day activities for a tour on the Consumer Goods offline mobile app.")
- [Configurations for Tours on the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_tour_configurations_for_mobileapp.htm&type=5&language=en_US)