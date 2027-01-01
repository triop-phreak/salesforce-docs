---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37d760ab84c5f4c00a49359638f5573794116d56e49119d4795ca26dcc9f0228
title: Configuring Merchants with Multiple Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_merchants_multiple_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_merchants_multiple_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5df2a4ca9a74be02526a1ab284a41681515c8f3c95f9690cb20dc002e11ecd39
description: The Point of Sale platform lets you configure merchants based on MerchantID, Locale, and Region.
products:
  - Commerce
release: "264"
---
# Configuring Merchants with Multiple Languages

The Point of Sale platform lets you configure merchants based on MerchantID, Locale, and Region.

A merchant on the Point of Sale platform is defined by three values: MerchantID, Locale, and Region. For example, a merchant can be based in the USA, Japan, and Canada.

Merchant ID = a unique merchant ID defined for a merchant.

Region = The country where customers ‌use the Point of Sale app.

Locale = The language within the region.

  
| MerchantID | Region | Locale |
| --- | --- | --- |
| BrandID | US | en\_US |
| BrandID | JP | ja\_JP |
| BrandID | CA | fr\_CA |

## Localization Components

There are three parts to localization for the POS app

- App Content
    
    This section refers to all the layouts and app configs for the merchant. The content created in one account can be copied over to other locales. This enables merchants to generate region-specific content in the local language.
- System Buttons, Filters, Icon texts, Date Format
    
    This is bundled with the app binary that is deployed on the device. These are displayed to the user based on their device settings.
- Product Catalog
    
    The product catalog is displayed based on the product feed that the merchant provides the CMS. For a locale of EN (English), you need product details in English and similarly, for FR (French) locale, you need a feed in the French language. This is important as we index different languages separately for effective search and tokenization.

## POS Settings

Each locale has different settings based on local regulations, preferences, and hardware configurations. These settings will be defined on CMS under Store, Server, and Active App Config settings. The settings can be copied from one locale to another.

## Promotions

Promotions have different call-out messages, terms, and conditions.