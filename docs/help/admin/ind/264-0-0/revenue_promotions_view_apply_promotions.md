---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a875c1cfaf6fd2cdf67dfb2f613a36e072fadd8bdd952cc12f865438e9723815
title: View or Apply Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_view_apply_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_view_apply_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef9271619351cce9f390febe191e08812496c4ab2f722070100fd7cd0a3e26e0
description: View and apply eligible promotions at different stages of the transaction lifecycle. Promotion availability depends on factors such as product selling models and sales channels.
products:
  - Revenue Cloud
release: "264"
---
# View or Apply Promotions in Revenue Cloud

View and apply eligible promotions at different stages of the transaction lifecycle. Promotion availability depends on factors such as product selling models and sales channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d222887e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222887e86 ">To apply promotions to sales transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222887e86 ">
              <p>Apply Promotions on Sales Transactions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Promotions Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

## View Promotions in the Browse Catalogs Window

The Browse Catalogs window shows eligible promotions for categories and products. For products, it shows product and category promotions.

Here are the considerations for promotions in the Browse Catalogs window.

- It shows only the promotions for root products.
- It shows up to 5 eligible promotions for a product. However, there’s no limit on the number of promotions that your product designers can configure or the promotions you can apply.
    
    To increase this limit to show up to 10 eligible promotions, contact Salesforce Customer Support.
- By default, it shows promotions based on the currency of the account selected for a transaction. However, your administrator can [configure settings to show promotions based on the transaction currency](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&release=264.0.0&type=5 "Complete this optional setup to show promotions based on the transaction's currency. By default, when you use multiple currencies in Salesforce, the Browse Catalogs window shows promotions based on the currency of the account associated with the transaction.").

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. Click **Browse Catalogs**.
3. To see the list of eligible promotions for a product or a category, click the corresponding promotions button.

## Apply Promotions from Product Configurator

View the list of promotions and apply promotions from product configurator.

1. [Open the product configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_launch_the_product_configurator.htm&type=5&language=en_US).
    
    The Product Configurator window shows the number of available promotions.
2. Click the number to see the list of available promotions and their details.
    
    For bundled products, the configurator shows only the eligible promotions for the root product. To apply manual promotions to child products, use the side panel on Transaction Line Editor.
3. To apply a promotion, turn on the toggle next to it.
    
    The summary section shows the number of applied promotions.

## Apply Promotions from Transaction Line Editor

See available promotions and apply manual promotions by using the side panel.

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. [Add products to the quote or order](https://help.salesforce.com/s/articleView?id=ind.qocal_sales_transactions_rev_cloud.htm&release=264.0.0&type=5 "Sales representatives use specialized actions to duplicate records, adjust pricing, and apply negotiated terms to streamline the transaction lifecycle. These tools ensure consistency across proposals and help sales reps manage complex customer requirements efficiently while reducing manual entry errors.").
3. Click a product name.
    
    The side panel appears.
4. Open the **Promotions** tab.
    
    The tab shows the list of eligible promotions.
5. To apply a promotion, turn on the toggle next to it.
6. To see the price waterfall for a line item, hover over its net unit price.

## View Promotions on Managed Assets

See promotions and the details of the promotions that are applied to managed assets.

1. From the App Launcher, find and select **Accounts** or **Contracts**.
2. Click a record.
3. Open the **Assets** tab.
4. To see promotion details in the side panel, click an asset name, and then click the **Promotions** tab.
    
    The tab shows the list of applied promotions.
5. If necessary, view promotions in the related list.
    1. Click ![Show Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_show_menu_button.jpg) next to the asset and select **View**.
    2. Open the **Related Lists** tab.
        
        The Asset Action Source Price Adjustment related list shows applied promotions.