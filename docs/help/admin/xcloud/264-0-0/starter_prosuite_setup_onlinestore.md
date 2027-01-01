---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7fd73aaab50f24b1c2cf25e0a535903e99f18676fe1444349dcdbf0c96f1eaf
title: Set Up an Online Store in Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_setup_onlinestore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_onlinestore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a4504b4ba853c2bcb327ff9d65c3d3bbe4533889246507616dd284d57ac1b4c
description: Create a digital shopping experience that represents your brand, engages shoppers, and drives sales.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Online Store in Starter and Pro Suite

Create a digital shopping experience that represents your brand, engages shoppers, and drives sales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

Use the Store Setup Assistant to help you set up your direct-to-consumer (D2C) online store.

The store setup assistant enables you to get a basic store up and running, but you have to complete additional setups to finalize your store, such as adding price books and products.

The setup process also generates one market for you. Markets are used to segment customers based on locale, allowing you to use one store instead of setting up multiple stores for different regions. If you’re using Pro Suite, you can create two additional markets.

When you create a D2C online store, a common set of standard objects is added to your Salesforce org. The set includes:

- Catalog: The entire collection of products offered in your store.
- Category: A logical grouping of products. Create multiple categories for a navigable hierarchy.
- Entitlement Policy: The customer gatekeeper that manages access to products and prices.
- Product: The products that are available to customers.
- Price Book: The available pricing for buyers and shoppers.

These objects are limited to specific licenses. Many of them, such as product, price book, and price book entry, are also used in other licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Commerce for Starter and Pro Suite uses Data Cloud to manage order confirmation emails. These Data Cloud features are automatically provisioned during the store setup process.

- **[Set Up Person Accounts to Let Guests Shop Your Store](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_personaccounts.htm&release=264.0.0&type=5)**  
    Person accounts are required for D2C online stores, which use them to represent shoppers who visit the store and purchase products.
- **[Set Up Store Branding](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storebranding.htm&release=264.0.0&type=5)**  
    Brand your online store to duplicate the look of your company's site. You can add colors, images, text size, and more to your store’s template theme. The settings you configure for the template’s theme apply across the storefront.
- **[Add a Product](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storeproduct.htm&release=264.0.0&type=5)**  
    Add a product to your online store. In addition to bulk loading products by using a CSV file, you can add products one at a time during store setup.
- **[Configure Store Checkout](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storecheckout.htm&release=264.0.0&type=5)**  
    Add checkout functionality to your store, including payment, shipping, and tax calculation services. By default, a new D2C store uses Managed Checkout, which includes smart store defaults for a streamlined checkout setup. A default shipping profile based on your store location and currency settings is automatically configured for you. You can change your profile and rates at any time.
- **[Preview and Activate Your Store](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storeactivate.htm&release=264.0.0&type=5)**  
    As you work on your online store, you can preview what it looks like to customers. When you’ve completed setup and you’re ready to make your store public, you publish the store and then activate it. To continue preparing your store for customers, follow the recommended actions on the store home page. Republish your store whenever you make changes.
- **[Enhance Your Store with Recommended Configurations](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storerecommendation.htm&release=264.0.0&type=5)**  
    After you activate and publish your online store, you can use recommended actions to further develop and configure your store. You can choose which recommended actions to take. Some are based on insights into your store and unique to your store’s data, and others are general recommended actions. Monitor goal progress over time with data-driven insights such as conversion rate, average order value, and site traffic.
- **[Create More Markets](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storemarkets.htm&release=264.0.0&type=5)**  
    Instead of standing up multiple stores for different regions, use one store and segment your customers into markets based on locale. To create a market, assign the price book, entitlement policy, currency, ship-to countries, and locales that it supports. Additional markets are available only for Pro Suite customers.
- **[Additional Configurations for Your Online Store](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_additionalconfigurations.htm&release=264.0.0&type=5)**  
    Additional configurations enable you to enhance the functionality and user experience of your online store.