---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2944e1485f4ed2ef1bdf4b12a366afd04b67b711d2bbb1c96897794a03ede872
title: Configure Advanced Pricing for Commerce in Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cfb3f587c0a60fcede3b332b256848c830d3328e2897ced142de46137e0ffe7
description: Configure Advanced Pricing powered by Revenue Cloud in order to use several Commerce features, including subscriptions and product configurator.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Advanced Pricing for Commerce in Your B2B Store

Configure Advanced Pricing powered by Revenue Cloud in order to use several Commerce features, including subscriptions and product configurator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you configure Advanced Pricing, make sure that standard pricing, including your price books, is set up. See [Standard Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_pricebooks.htm&release=264.0.0&type=5 "To set up standard pricing for your B2B store, configure standard and custom price books and buyer groups. Highlight reduced pricing for customers by configuring a strikethrough price book.").

## Turn On Advanced Pricing

Follow these steps to enable Advanced Pricing for B2B Commerce. Commerce automatically sets up the required pricing recipe, decision tables, and pricing procedure template.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Go to the Pricing tab.
4. Under Advanced Pricing Setup, turn on **Advanced Pricing for Commerce Powered by Revenue Cloud**. If you don't see the setting enabled, refresh your browser.
    
    This setup can take a few minutes to complete. After you enable Advanced Pricing for Commerce Powered by Revenue Cloud, the Commerce Default Pricing Procedure is added and activated in your org.
5. Under Subscription Management, turn on **Subscriptions**. If you don't see the setting enabled, refresh your browser.
6. Proceed to [Sync Pricing Data](#sync_pricing_data "When configuring Advanced Pricing for B2B Commerce, sync your pricing data to provide the most recent information to decision tables mapped to a pricing recipe.").

## Sync Pricing Data

When configuring Advanced Pricing for B2B Commerce, sync your pricing data to provide the most recent information to decision tables mapped to a pricing recipe.

1. From Setup, in the Quick Find box, search for and select **Salesforce Pricing Setup**.
2. In the Select a Pricing Recipe section, select **CommerceDefaultRecipe**.
3. Sync pricing data.
4. Proceed to [Configure Pricing Procedure](#configure_pricing_procedure "When configuring Advanced Pricing for B2B Commerce, configure a pricing procedure for your store to calculate prices.").

## Configure Pricing Procedure

When configuring Advanced Pricing for B2B Commerce, configure a pricing procedure for your store to calculate prices.

1. From the App Launcher, find and select **Pricing Procedures** and check if a procedure exists. Depending on your setup, either clone the default template or create a new version of your existing procedure.
    
    - If you don't have a pricing procedure, clone the default template:
    
    1. From the App Launcher, find and select **Expression Set Templates**.
    2. Select **Commerce Default Pricing Procedure**.
    3. If your org supports multiple currencies, under Pricing Setting, map the Currency field to the `CurrencyIsoCode` context tag.
    4. Save the template as a new pricing procedure.
        
        Assign a rank, and mark the pricing procedure as active. Salesforce recommends that you don't change the default name of the pricing procedure.
    
    - If you have a pricing procedure, create a new version:
    
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Select your existing pricing procedure.
    3. Click **Save As** and select **New Pricing Procedure Version**.
    4. Enter a new version number and save.
    5. If your org supports multiple currencies, under Pricing Setting, map the Currency field with the `CurrencyIsoCode` context tag.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
        
        Note To turn on multicurrency in your org that has active pricing procedures linked to predefined Salesforce Pricing lookup tables, deactivate your pricing procedure, turn on multicurrency, and then activate your pricing procedure.
    6. In Expression Set Properties, assign a rank, and then activate the pricing procedure. Salesforce recommends that you don't change the default name of the pricing procedure.
2. Verify that your pricing procedure is active in the org and in your store.
    1. From the App Launcher, find and select **Pricing Procedures**.
        
        Make sure your new or modified pricing procedure is displayed.
    2. In your store, go to **Website Design**, and then click **Experience Builder**. Go to the Product page and refresh it to verify that the correct price is displayed.
3. Proceed to [Refresh B2B Store Pricing Decision Tables](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&release=264.0.0&type=5 "To ensure accurate price calculations, map your price records to the correct pricing logic. Use the table to identify which Decision Table handles each pricing component type and when you should refresh each component type.").

#### See Also

- [Manage Pricing Recipes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&language=en_US)
- [Clone and Select a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&language=en_US)
- [Support Multiple Currencies in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&language=en_US)