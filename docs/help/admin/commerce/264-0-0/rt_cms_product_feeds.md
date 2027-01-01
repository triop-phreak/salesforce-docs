---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a9f0da4014466fbe393c195e9523a0ff8080928963d9b34adc753b024c7773c
title: Product Feeds for Multiple Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_product_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_product_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6c3524057e1ea66dbf165f29a76a051b9d0da3dfe9774eac0a4671797721d1f
description: Use product feeds in Point of Sale CMS to manage products in multiple languages.
products:
  - Commerce
release: "264"
---
# Product Feeds for Multiple Languages

Use product feeds in Point of Sale CMS to manage products in multiple languages.

The products are displayed based on the product feed that is provided. The feed must have a column for language so that it can distinguish which products are for certain locales.

For example, you ‌want to have the same product listed for both a locale of English and a locale of French. In your feed, you ‌‌have two rows for that product with the language column having a value of EN for one row and FR for the other row. Within those respective rows, you can provide language-specific product descriptions, colors, sizes, and so on

![Miltiple Language Product Feed in English and French](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_product_feeds.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip It is recommended that the values in the language column are in a two-letter ISO language code, for example EN, ES, FR, and so on

To view a list of products that are configured for a specific language:

1. Go to CMS > Products > Products.
2. Select the language using the Language dropdown in the upper left of the screen.