---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4c0a0efd7fa9d88b40c2be4f6a997d34df3fcc04eff2205f502abba5677147b
title: Manage Promotions in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_promotions_in_revenue_cloud_for_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_promotions_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39b3844b2b54d1226e909ed4f2daca8fef8c655cf15397d9f13d66a28bf96224
description: Promotions are a powerful tool for businesses to influence purchasing decisions and stimulate growth. Sales reps can view simple and term-based promotions applicable to a product on the Catalogs page. Apply these promotions to quotes and orders during the configuration process from the Sales Transaction Line Editor or Configurator. With term-based promotions, sales reps can also apply a discount across a set number of terms and hold the customer to a commitment period, and view the reward duration and discount for each buying option before adding a product. The price waterfall shows real-time price adjustments that reflect the discounts. Sales reps can view applied promotions on assets, and efficiently manage products with promotions through amendment, renewal, and cancellation processes. For term-based promotions, the Promotions available during an amendment depend on the pricing source of the asset.
products:
  - Communications
release: "264"
---
# Manage Promotions in Revenue Cloud for Communications

Promotions are a powerful tool for businesses to influence purchasing decisions and stimulate growth. Sales reps can view simple and term-based promotions applicable to a product on the Catalogs page. Apply these promotions to quotes and orders during the configuration process from the Sales Transaction Line Editor or Configurator. With term-based promotions, sales reps can also apply a discount across a set number of terms and hold the customer to a commitment period, and view the reward duration and discount for each buying option before adding a product. The price waterfall shows real-time price adjustments that reflect the discounts. Sales reps can view applied promotions on assets, and efficiently manage products with promotions through amendment, renewal, and cancellation processes. For term-based promotions, the Promotions available during an amendment depend on the pricing source of the asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114562e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">To manage promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">
              <p>Apply Promotions on Sales Transactions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Promotions Viewer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">To create orders from a quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">
              <p>Revenue Cloud for Communications Features</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">To amend assets with promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">InitiateAmendment API</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">To renew assets with promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">InitiateRenewal API</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">To cancel assets with promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114562e69 ">InitiateCancellation API </td>

          </tr>
        </tbody>
      </table>

## View Promotions in the Browse Catalog Window

View products and promotions applicable to the product in a catalog. View automatic promotions applied to the product and add products from a catalog to the quote or order record page. After browsing the catalog and selecting a product, you can configure the product or add the product directly to the quote line items or order line items.

Here are some of the considerations for promotions in the Browse Catalogs window.

- Shows only the promotions for root products.

1. Open the quote or order record.
2. Click **Browse Catalogs**, select a catalog, and click **Next**.
3. To view the promotions applicable for a category, click **View Promotions** on the banner.
4. To view the promotions applicable for a product, click **Promotions** next to the product.
5. Click **Add** to add the product.
6. Save your changes.
    
    The products are added to the quote line items or order line items.

## Promotions Across Buying Options

When a product supports more than one Product Selling Model, it appears as multiple buying options. Compare the reward duration and discount for each buying option, and select the best one before you add the product.

When a product supports more than one Product Selling Model, the product list page shows the product as multiple buying options. A single term-based promotion can produce a different reward duration and discount value for each buying option. For example, the same promotion can show a 6-month benefit at one discount value for a monthly buying option, and a different duration or value for another.

Review the reward duration and discount shown for each buying option, and select the one that offers the best discount before you add the product to the cart.

## View and Apply Promotions in Product Configurator

View products and promotions applicable to the product in a configurator. Promotions apply in different ways depending on their type. Automatic promotions apply on their own when you add an eligible product, and you can't remove them. Manual promotions appear in the product configurator so that you can apply them yourself. Use the product configurator to view eligible promotions for a product and turn on the manual promotions that you want.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note You don't apply automatic promotions here. Salesforce applies them automatically when you add an eligible product, and you can't remove them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The product configurator doesn't show coupon-applied promotions.

1. Open the configurator.
    
    The Product Configurator window shows the number of available promotions.
2. To view the promotions applicable for a product, click **Promotions** next to the product.
    
    For bundled products, the configurator shows only the eligible promotions for the root product. To apply manual promotions to child products, use the side panel on Sales Transaction Line Editor.
3. Turn on the toggle to apply a promotion.
4. Save your changes.
    
    Salesforce applies the discounts to the product.

## Apply Promotion to Quote Line Items or Order Line Items

Apply manual promotions to quote line items or order line items in the Sales Transaction Line Editor so that sales reps can offer discounts on products and services. Sales reps can select the manual promotions they want to apply, while the automatic promotions are auto-applied.

1. Open the quote or order record.
2. For quote line items, click the **Quote Line Items** tab. For order line items, click the **Lines** tab.
3. Click a product from the list.
    
    A side panel opens that shows all the available promotions.
4. On the Promotions tab, apply the promotions that you want.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Automatic promotions are applied automatically and can't be removed. You can only apply and remove manual promotions.
5. Save your changes before applying promotions to other line items.
    
    The promotions are applied and the prices are updated.

## Create Orders from a Quote with Promotions

Quickly create one or multiple orders from a single quote that has promotions based on different criteria, such as recipients, fields, or groups.

To create an order from a quote, see [Create Orders from a Quote](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_from_a_quote_in_communications_cloud_sales.htm&language=en_US).

You get a notification about the status of the order creation. The promotions applied to the quote line items are added to the order items. To view a list of orders filtered by quote for multiple orders, click **View the new Orders**. You can also apply additional promotions to the orders.

## Create Assets from an Order with Promotions

Assets are automatically created upon activation of an order that includes promotions. To view the promotions applied to an asset, go to the Accounts, and select Assets with promotions.

## View Promotions Applied to Assets

Sales reps can view promotions applied to the asset from the Promotions tab and the Related Lists tab of an asset.

1. From the App Launcher, find and select **Accounts**.
2. Open an account record.
3. Click the **Assets** tab.
4. To see promotion details from the side panel, click an asset name.
    
    The Promotions tab shows the list of applied promotions.
5. To see promotions from the related list, open an asset, and click the **Related Lists** tab.
    
    The Asset Action Source Price Adjustment related list shows applied promotions.

## Amend, Renew, and Cancel Assets with Promotions

Sales reps can use the Managed Asset viewer on your account to amend, renew, or cancel (ARC) assets that have promotions to meet the needs of your customers.

To amend, renew, and cancel assets, see [Amend, Renew, and Cancel Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_assets_in_revenue_lifecycle_management.htm&language=en_US).

Here are some of the considerations for ARC of assets with promotions.

- The eligible promotions available in the quote or order depend on the pricing source of the asset. When you amend an asset whose pricing source is list price, you can see previously applied promotions and apply new eligible promotions. By default, the pricing source is empty and is treated as list price. When you amend an asset whose pricing source is last transaction price, you can see previously applied promotions but can't apply new promotions.
- When you renew an asset, the pricing source is a list price, and you can apply new promotions.
- When you cancel an asset, the pricing source is the last transaction price, and you can see the previously applied promotions.
- When a promotion is applied during an initial sale, amendment, or renewal, it generates an Asset Action Source Price Adjustment record for an asset. Each time users apply the same or different promotions in separate transactions, an Asset Action Source Promotion record is created for every transaction.
- Quantity editing on amended and renewed line items is disabled. In Revenue Cloud for Communications Settings, the Quantity Editing on Amended and Renewed Line Items toggle is turned off. If you don't use promotions, turn on this toggle to change quantities.

Here are some of the considerations for promotions.

- Eligible promotions appear on an amended line only after the line is repriced. To reprice the line, change an attribute or add a child product.

#### See Also

- [Set Up Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_promotions_in_revenue_cloud_for_communications.htm&language=en_US)
- [Design Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_design_promotions_in_revenue_cloud_for_communications.htm&language=en_US)
- [View or Apply Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_view_apply_promotions.htm&language=en_US)
- [Considerations to Amend, Renew, or Cancel Assets](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_use_arc_considerations.htm&language=en_US)