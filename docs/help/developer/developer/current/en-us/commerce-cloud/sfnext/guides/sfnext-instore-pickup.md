---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a97dba7d112c5b621127c8f5a2a8682fa76303267fb8ec1f980e3164bfe514
title: Enhance Shopper Experience with Store Locator and In-Store Pickup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-instore-pickup.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-instore-pickup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6db36784c8c425c5a12a928b5bdd06540a290904b7795066cc136257ef5c9cb
products:
  - B2C Commerce
---
# Enhance Shopper Experience with Store Locator and In-Store Pickup

With store locator, shoppers find stores near a specific zip code or their current location. With in-store pickup, shoppers choose whether to pick up a product at the store or have it delivered to an address. These features provide flexibility and convenience, boosting in-store sales while meeting diverse shopper needs.

In-store pickup depends on the Shop the Store feature, which enables shoppers to refine search results for a specific store. Shoppers refine search results and category-browse through the In Stock checkbox on the Product Listing Page (PLP). For more information, see [Shop the Store](https://help.salesforce.com/s/articleView?id=cc.b2c_shop_the_store.htm&type=5) in _Salesforce Help_.

Find nearby stores by entering a zip code or by using geolocation.

![Find nearby stores by entering a zip code or by using geolocation](https://developer.salesforce.com/docs/media/sfnext/sfnext-store-locator.png '{"class": "image-md"}')

Filter products by in-store availability at your selected store.
![Filter products by in-store availability at your selected store](https://developer.salesforce.com/docs/media/sfnext/sfnext-bopis.png '{"class": "image-xl"}')

## Default Extensions

Create Storefront Next with the Store Locator and Buy Online Pickup In Store extensions. These extensions are enabled by default when you create Storefront Next in Business Manager or the CLI.

## Configure Stores and Inventory Lists in Business Manager

- Add the countries that you want shoppers to find on your site. See [Store Geolocation Data in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_store_geolocation_data.htm&type=5).
- Enable Shop the Store feature. Add stores and associate an inventory list with each store. See [Enable Shop the Store](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_shop_the_store.htm&type=5) in _Salesforce Help_.
- Enable in-store pickup:
  - In Business Manager, click App Launcher, and then select **Merchant Tools > Ordering > Shipping Methods**.
  - Under Store Pick Up, click **Store Pickup Enabled**.

### Store Locator Constraints

- Returns up to 200 stores at a time.
- Searches for stores within a maximum radius of 100 kilometers. The default unit is kilometers but you can change it to miles in `/src/extensions/store-locator/stores/store-locator-store.ts`.
