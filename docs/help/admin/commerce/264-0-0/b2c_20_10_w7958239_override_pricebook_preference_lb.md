---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fca4860960e5dc72117809cba266cb2739f62b91d66540d4083825e8bff7c246
title: New Override Price Books Preference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_10_w7958239_override_pricebook_preference_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_w7958239_override_pricebook_preference_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c697b6d64195b0cc3985c9087f6aea72a6db160e4111ef2ff1f62d5e1edfd422
description: Merchandisers can now define a hierarchical override model that lets store-level prices override parent price book prices. The feature is controlled by a new preference, Enable Price Books Override, which can be found in the new Pricing Preferences module. This feature is helpful for merchants with repeated price entries in store-level price books because reducing the total price entries can optimize storefront lookup prices.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Override Price Books Preference

Merchandisers can now define a hierarchical override model that lets store-level prices override parent price book prices. The feature is controlled by a new preference, Enable Price Books Override, which can be found in the new Pricing Preferences module. This feature is helpful for merchants with repeated price entries in store-level price books because reducing the total price entries can optimize storefront lookup prices.

Where: To access the global admin preference, go to Administration > Global Preferences > Pricing Preferences > Enable Price Books Override.

How: Define a parent-child relationship by setting one price book to be based on another. Define this relationship on either the Price Book screen or via XML imports. If you disable the preference, the cheapest price is returned rather than the price from the child price book. Prices defined in the child price book override prices in the parent price book. If the prices in the child price book are empty, the engine inherits the prices from the parent price book for the product.