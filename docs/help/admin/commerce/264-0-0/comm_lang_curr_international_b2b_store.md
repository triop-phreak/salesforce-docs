---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bdc0314d2de794ab7e94d618268ee98a0c5edef3543e69c51737c7da331d765
title: Configure Language, Ship-To Countries, and Currencies for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_lang_curr_international_b2b_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2b_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bbaa35ec6ceed22c8a27870998c070be7145a1bd052734e66584fa95d4062c8
description: Configure your B2B store for international customers by specifying the languages, shipping countries, and currencies that you support. Buyers can then see the pricing and shipping options based on their location and account.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Language, Ship-To Countries, and Currencies for a B2B Store

Configure your B2B store for international customers by specifying the languages, shipping countries, and currencies that you support. Buyers can then see the pricing and shipping options based on their location and account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These steps assume that you’ve already created a D2C store using the D2C store template. See step two in [Set Up Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&release=264.0.0&type=5 "Use the automated and guided assistant to configure your Salesforce org for Commerce and create an online store. Preview and polish the store before going live.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important To validate addresses in checkout, your store must support at least one ship-to country. If you don’t select a ship-to country, address validation fails.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Under Localization, click the pencil icon next to Supported Languages. Move the languages for your store from Available to Chosen, and select the store’s default language from the dropdown.
    
    - The available languages are the languages enabled in Translation Workbench. B2B stores can support up to 25 languages.
    - Buyers see the store in the language configured in their user record. If a buyer is configured to use a language that’s not supported in the store, they see the store in the store’s default language. If a buyer changes their own language in the customizable user settings component to a language not supported in the store, they see the store in the store’s default language. To create a store that allows buyers to select a language for the store, use the markets feature. See [Segment a Store into Markets Based on Locale](https://help.salesforce.com/s/articleView?id=commerce.comm_markets.htm&release=264.0.0&type=5 "Instead of standing up multiple stores for different regions, use one store and segment your customers into markets based on locale. When customers visit the store, they can choose their locale. Based on their selection, the store displays prices, promotions, and entitlements specific to their market. You can have a total of up to 25 active locales for a store across all markets. For example, your store could have one market with 25 locales or 25 markets with one locale each. A locale can be used only one time across all markets assigned to a store.").
    - If you have a store built on an Aura template, we recommend publishing your store in English to avoid checkout failures. Your store will still be translated once its published based on your supported languages.
4. (Optional) Under Supported Ship To Countries, move the countries that you want to support to Chosen.
    
    If you don’t see the Supported Ship To Countries list, check whether your Salesforce admin has added the field to the layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note The Ship-to Country setting doesn’t generate a country picklist that displays on your store. To display a country picklist requires writing customized code.
5. (Optional) Under Default Ship To Country, click the dropdown and select a supported country.
    
    If you don’t see the Default Ship To Country dropdown, check whether your Salesforce admin has added the field to the layout.
6. Under Pricing, click the pencil icon next to Supported Currencies. Move the currencies for your store from Available to Chosen, and select the store’s default currency.
    
    The available currencies are the currencies enabled in your org. See [Support Multiple Currencies in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&release=264.0.0&type=5 "To support international customers, provide multiple currencies in your B2B store. By default, a store supports only the currency listed as the currency locale on your Company Information page, unless you turn on multiple currencies. The currency settings apply to all stores in your org."). The currency displayed to the buyer is the currency configured for the buyer’s account. If the currency for the buyer’s account isn’t supported in the store, the store’s default currency is shown. If the price books or promotions that a buyer has access to don’t use the currency configured in the buyer’s account, products are shown without prices, and promotions aren’t activated.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important Buyers don’t select a currency during shopping. A B2B buyer’s currency is assigned when their buyer account is created.
7. Save your changes.
8. From the store’s home page, click the **Experience Builder** tile.
9. Click the gear icon, and click **Languages**.
10. If the languages that you want to use aren’t listed under Site Language, click **Add Languages** and add them.
11. From the Default Site Language dropdown, select the default language for the store.
    
    The default language that you select in Experience Builder must be the same as the default language that you selected on the Administration tile for the store.

#### See Also

- [Configure Tax Settings for a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_taxes_international_store.htm&release=264.0.0&type=5 "Configure tax settings for a B2B store.")