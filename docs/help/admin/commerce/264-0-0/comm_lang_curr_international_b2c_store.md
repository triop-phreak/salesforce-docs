---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78871882cf488a3775af4eae0045024f1dd1b171d1fdb587c6bb268f6bf021fc
title: Configure Language, Ship-To Countries, and Currencies for a D2C Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_lang_curr_international_b2c_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2c_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a50caa873126d5089e8b5b17a8996369c3a586851dc71a36da0c02e2e758bdc
description: Specify the language, ship-to countries, and currency settings for a D2C store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Language, Ship-To Countries, and Currencies for a D2C Store

Specify the language, ship-to countries, and currency settings for a D2C store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These steps assume that you’ve already created a D2C store using the D2C store template. See step two in [Set Up Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&release=264.0.0&type=5 "Use the automated and guided assistant to configure your Salesforce org for Commerce and create an online store. Preview and polish the store before going live.").

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Under Localization, click the pencil icon next to Supported Languages. Move the language for your store from Available to Chosen, and select the store’s default language from the dropdown.
    
    The available languages are the languages enabled in Translation Workbench. See [Enable Translation Workbench](https://help.salesforce.com/s/articleView?id=commerce.comm_translation_workbench.htm&release=264.0.0&type=5 "To assist with localizing B2B store information, enable the Translation Workbench and add the languages that you want to use in your stores."). D2C stores can support up to 25 languages.
4. Under Supported Ship To Countries, move the countries that you want to support to Chosen.
    
    If you don’t see the Supported Ship To Countries list, check whether your Salesforce admin has added the field to the layout.
5. Under Default Ship To Country, click the dropdown and select a supported country.
    
    If you don’t see the Default Ship To Country dropdown, check whether your Salesforce admin has added the field to the layout.
6. Under Pricing Supported Currencies, move the currencies your store supports from Available to Chosen, and select the store’s default currency.
    
    The available currencies are the currencies enabled in your org. See [Support Multiple Currencies in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&release=264.0.0&type=5 "To support international customers, provide multiple currencies in your B2B store. By default, a store supports only the currency listed as the currency locale on your Company Information page, unless you turn on multiple currencies. The currency settings apply to all stores in your org.").
7. Save your changes.
8. From the store’s home page, click the **Experience Builder** tile.
9. Click the gear icon, and click **Languages**.
10. If the language that you want to use isn’t listed as a Site Language, click **Edit Languages** to add it.
11. From the Default Site Language dropdown, select the default language for the store.
    
    The default language that you select in Experience Builder must be the same as the language that you selected on the Administration tile for the store.
12. Add the Country Selector component to the footer of your store.

#### See Also

- [Configure Language, Ship-To Countries, and Currencies for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2b_store.htm&release=264.0.0&type=5 "Configure your B2B store for international customers by specifying the languages, shipping countries, and currencies that you support. Buyers can then see the pricing and shipping options based on their location and account.")