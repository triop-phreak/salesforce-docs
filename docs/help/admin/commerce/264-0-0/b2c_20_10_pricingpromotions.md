---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cd4b3578e1565ec582692313f1f9982c220a49cb51310529c0f0e44e9434f5d
title: Pricing and Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_10_pricingpromotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_pricingpromotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d3e3b14da35004c2d14f75c425d90e2836de389263d5f4c8a986f3a91ad814c
description: Review the new B2C Commerce Pricing and Promotions features in the 20.10 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pricing and Promotions

Review the new B2C Commerce Pricing and Promotions features in the 20.10 release.

- **[New Override Price Books Preference](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_w7958239_override_pricebook_preference_lb.htm&release=264.0.0&type=5)**  
    Merchandisers can now define a hierarchical override model that lets store-level prices override parent price book prices. The feature is controlled by a new preference, Enable Price Books Override, which can be found in the new Pricing Preferences module. This feature is helpful for merchants with repeated price entries in store-level price books because reducing the total price entries can optimize storefront lookup prices.
- **[New Total Price Entries Quota](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_20_w7832768_new_price_quota_lb.htm&release=264.0.0&type=5)**  
    We're enforcing a new quota on total price entries. Customers now receive a WARN error when they reach 290 million price entries and an ERROR when they reach 300 million price entries.
- **[New High Scale Price Book Limit on Number of Prices](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_w8100859_hspb_limit.htm&release=264.0.0&type=5)**  
    To maintain peak performance for high scale price books, each price book is capped at 300 million prices.