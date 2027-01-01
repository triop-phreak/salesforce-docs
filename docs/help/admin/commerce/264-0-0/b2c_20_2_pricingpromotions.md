---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52995d45435adc4bafca8df2660838671a62010da742c1f81fcc7415a47bea8
title: Pricing and Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_2_pricingpromotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_pricingpromotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e414ee8adef194ff2c146e126e18102cfa2b3a04fe0776f2d755845a1dc5d58
description: Review the new B2C Commerce Pricing and Promotions features and enhancements in the 20.2 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pricing and Promotions

Review the new B2C Commerce Pricing and Promotions features and enhancements in the 20.2 release.

- **[Business Manager Supports Product Prices of up to 16 Digits](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w7069116_product_prices_16_digits_lb.htm&release=264.0.0&type=5)**  
    The limit for product prices set in Business Manager is now 16 digits. Twelve of those digits are visible. Previously, the limit was 10 digits and only 8 digits were visible.
- **[Business Manager Now Shows 12 Digits of Promotion Rule Prices](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w7069124_promotion_rule_prices_12_digits_lb.htm&release=264.0.0&type=5)**  
    Business Manager now shows 12 digits of promotion rule prices. Previously, only five were visible.
- **[Storefront Search Supports Price Book-Based Promotions When Using High Scale Price Books](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w6899593_search_supports_promotions_hsbp_lb.htm&release=264.0.0&type=5)**  
    When a shopper uses the storefront to search for products with a price book-based promotion, results now include products in High Scale Price Books. Previously, if a product's price was only defined in a High Scale Price Book, shoppers couldn't search for it.
- **[Promotions Apply to High Prices](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w7072549_high_price_promotion_lb.htm&release=264.0.0&type=5)**  
    Products, orders, and shipments with prices greater than 2,147,483,647 of any currency can receive promotions again.
- **[Promotional Price Rounds to Site Currency Precision](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w7088024_promtional_price_round_lb.htm&release=264.0.0&type=5)**  
    Promotional prices displayed on a product listing or display page rounds to the precision of the site current. Previously, the price always rounded to two decimal places.