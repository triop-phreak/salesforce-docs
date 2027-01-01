---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3739b72125f52e0f0d43dcf439efbdcc7fdf306713e11d435a0b351529d8c550
title: Site Preferences in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_site_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_site_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d1535abf0e284d4ce6d12acc8cdc179a6fd49f35ad06aa4f33725e811b38520
description: Use site preferences to control the behavior of individual Salesforce B2C Commerce sites.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Site Preferences in B2C Commerce

Use site preferences to control the behavior of individual Salesforce B2C Commerce sites.

## How B2C Commerce Site Preferences Work

Site preferences in B2C Commerce control the behavior of an individual site. Each site has its own preference values, so sites in the same organization can behave differently. Site preferences cover areas such as baskets, orders, search, storefront URLs, source codes, site locales, privacy, and product and content locking.

## Where to Find B2C Commerce Site Preferences

In Business Manager, open the App Launcher, and then select Merchant Tools > site > Site Preferences. Select a preference group, such as Basket Preferences, Order Preferences, or Privacy Settings. Some site-level settings are in other modules. For example, search preferences are under Merchant Tools > site > Search > Search Preferences.

## Custom Site Preferences in B2C Commerce

If the built-in preference groups don't cover a setting you need, you can create custom preferences for a site in B2C Commerce. Custom preferences make properties of the system modules configurable in Business Manager. You need write permission for System Object Types to configure them.

- **[Configure Product and Content Locking for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_product_and_content_locking.htm&release=264.0.0&type=5)**  
    Define how many minutes a product or content asset is locked when you’re editing it. During this time, other users can't edit the product record or content asset. The lock releases when the time is up.
- **[Add Favorites to Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_adding_favorites_to_homepage.htm&release=264.0.0&type=5)**  
    To find your most used modules quickly, set your top B2C Commerce Business Manager modules as favorites. Add up to 20 site-specific or global modules to the Business Manager home page. Site-specific modules are available only for the selected site.
- **[Set A/B Test Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_ab_test_preferences.htm&release=264.0.0&type=5)**  
    A/B test preferences determine the behavior of A/B tests.
- **[Use IP Filters to Improve Report Data](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_cidr_ip_filters.htm&release=264.0.0&type=5)**  
    Internal performance and load testing tools can contaminate your reports and dashboard data. This contamination makes it difficult to distinguish between generated traffic and actual customer behavior. Specify IP address ranges to filter out traffic from your internal testing tools and make sure that your analytics reflect genuine B2C Commerce customer interactions.
- **[Gift Certificate Site Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_gift_certificate_site_preferences.htm&release=264.0.0&type=5)**  
    Set the site preferences that control gift certificate emails and exports in Business Manager.
- **[Configure Allowed Currencies in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_allowed_currencies.htm&release=264.0.0&type=5)**  
    Add allowed currencies to your store to sell products to more customers in more locales.
- **[Currency Precision in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_currency_precision_non_standard.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce follows an international standard for supported currencies, but certain currencies have different levels of precision.
- **[Customer Lists Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_customer_lists_preferences.htm&release=264.0.0&type=5)**  
    Control how your storefront responds when a customer fails a login attempt. Lock an account after a specified number of failed attempts to prevent brute-force attempts to crack the customer's password.
- **[Custom Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_custom_preferences.htm&release=264.0.0&type=5)**  
    Create custom preferences for sites, and use them to make properties of the system modules configurable in Business Manager. Configurable custom preferences make it easy to adapt system functionality when your requirements change. The list of preferences and groups appears in the order that you configured them in the system object definition.
- **[Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5)**  
    When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.
- **[Configure Basket Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&release=264.0.0&type=5)**  
    Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.
- **[Temporary Baskets in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_temporary_baskets_in_b2c_commerce.htm&release=264.0.0&type=5)**  
    A temporary basket calculates totals, promotions, and availability for a purchase without affecting the shopper’s regular storefront basket. Learn what temporary baskets are, how they differ from shopper baskets, and when to use them.
- **[Configure Site Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_site_locales.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce is structured as an organization containing one or more sites (storefronts). Define locale settings in Business Manager for these two entities, first at the organization level and then at the site level.
- **[Specify Source Code Site Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_specifying_source_code_site_preferences.htm&release=264.0.0&type=5)**  
    Merchants use source codes to track customer activity and the source of incoming visits to a storefront. Salesforce B2C Commerce source-code groups let you use this information to manage items such as customer redirects, price books, and campaigns. Specify how you want B2C Commerce to handle source codes via site preferences.
- **[Set Search Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_search_preferences.htm&release=264.0.0&type=5)**  
    The search preferences that you configure control how search behaves on your B2C Commerce instance. You can export these preferences.
- **[Order Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences.htm&release=264.0.0&type=5)**  
    Select how Salesforce B2C Commerce processes orders.
- **[Order Preference Import and Export](https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences_import_export.htm&release=264.0.0&type=5)**  
    Import and export some B2C Commerce order preferences.
- **[Limit Storefront Order Access](https://help.salesforce.com/s/articleView?id=cc.b2c_limit_storefront_order_access_settings.htm&release=264.0.0&type=5)**  
    Unauthorized access to B2C Commerce storefront orders happens when someone accesses an order through a storefront session by using a different customer ID than the one that created it. This mismatch exposes the order's details to unauthorized users.
- **[Set the Order Allowlist](https://help.salesforce.com/s/articleView?id=cc.b2c_set_order_allowlist.htm&release=264.0.0&type=5)**  
    To improve the security and manageability of order access within your B2C Commerce storefront, Salesforce recommends turning on the Allow List option in the Limit Storefront Order Access setting. This feature is useful if you haven’t yet implemented any restrictions on Storefront Order Access. After you turn on this feature, specify which controllers are permitted to access order information and execute order-related functions.
- **[Configure Storefront URL Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_url_preferences.htm&release=264.0.0&type=5)**  
    Enable your SEO URL rules for a B2C Commerce site.
- **[Embedded CDN](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that serves content from locations close to your shoppers for fast response times. eCDN also absorbs high or sudden increases in traffic, so your sites stay fast and responsive as demand grows.