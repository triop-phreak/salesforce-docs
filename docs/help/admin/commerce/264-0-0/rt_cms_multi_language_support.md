---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04d780536c415adff9315c34ca0cdd00c28a3955df013cda23b822264428487b
title: Multi-Language Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_multi_language_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multi_language_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb11d55144042adb0366b47701c3334236a29e64c93c39b83e72e6514178be28
description: POS supports multiple languages in the same country, which benefits merchants in different locales across the globe.
products:
  - Commerce
release: "264"
---
# Multi-Language Support

POS supports multiple languages in the same country, which benefits merchants in different locales across the globe.

The POS can localize as part of its main platform features. This means you can run multiple languages in the same country. This can be helpful for merchants based in different locales across the globe, allowing languages to be switched within one account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Multilanguage support is only available to merchants configured for it during their initial setup, a process managed by Salesforce. For more information, contact Salesforce Customer Support.

## Supported Languages

The modern POS app supports these languages out of the box:

- English (default)
- French
- Polish
- Spanish
- Portuguese
- Japanese
- Dutch
- Italian
- German
- Chinese, Simplified
- Catalan
- Malay

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Point of Sale leverages machine translation to automatically translate UI text on the POS app.

## Prerequisites

- Modern POS App Build: 7.16.5 & later.
- Platform Support: iPhone & iPad
- Offline Support: yes, but default language only

## Use Cases Supported

- Configuring merchants with multiple languages in the same region.
- Product feeds for importing into Point of Sale.
- Multiple-language localization on the POS app.
- Multiple language configurations on the CMS for:
    - POS app configuration
    - Email & Print templates
    - Layouts
    - Promotions
    - Reason codes
    - Tax
- Language selection in the POS app user interface.

- **[Configuring Merchants with Multiple Languages](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_merchants_multiple_languages.htm&release=264.0.0&type=5)**  
    The Point of Sale platform lets you configure merchants based on MerchantID, Locale, and Region.
- **[Product Feeds for Multiple Languages](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_product_feeds.htm&release=264.0.0&type=5)**  
    Use product feeds in Point of Sale CMS to manage products in multiple languages.
- **[Languages Localization on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_localization_pos_app.htm&release=264.0.0&type=5)**  
    Set up language localization deep links in the POS app through CMS configurations.
- **[Multiple Language Configuration on Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multiple_language_configuration.htm&release=264.0.0&type=5)**  
    Point of Sale lets you set up apps in different languages. You can also set up email and print templates, layouts, promotions, reason codes, and tax.
- **[Language Selection and Usage](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_language_selection_and_usage.htm&release=264.0.0&type=5)**  
    The POS app lets users change the language at any time or select a language for a specific operation, such as searching for products or printing receipts.
- **[Troubleshooting](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multilanguage_troubleshooting.htm&release=264.0.0&type=5)**  
    Make sure that your device's region and language settings are correctly configured to avoid errors while loading a specific app configuration in the Point of Sale (POS) App.