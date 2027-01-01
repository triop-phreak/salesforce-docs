---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d37fe6abe67999cea45de2de69949ef770aa79aca0296ec7cbdd15816febfbd
title: Pricing and Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_8_pricingpromotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_pricingpromotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3258cdff9ea4b3e1c55a882257e94836d7291c03d4a4a01403e0e5691893dd9f
description: Review the new B2C Commerce Pricing and Promotions features in the 20.8 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pricing and Promotions

Review the new B2C Commerce Pricing and Promotions features in the 20.8 release.

- **[Enhanced Flexibility with Promotions Proration Exclusivity and Combinability](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_w7741877_prorate_across_product_promo_lb.htm&release=264.0.0&type=5)**  
    You can now prorate select product promotions across all eligible products in a cart. This enhancement is available for amount and percent promotions. Enable this option using the checkbox that appears for applicable promotions.
- **[High Scale Price Book Activation Moved to Admin Feature Toggle](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_w7743116_high_scale_price_books_admin_feature_toggle_lb.htm&release=264.0.0&type=5)**  
    Business Manager admins can use a feature toggle to enable or disable High Scale Price Books. The High Scale Price Books feature is intended for customers who import prices frequently and don't create or modify prices directly in Business Manager.
- **[Enhanced Error Handling for In-Cart Promotion Evaluation](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_w7743134_enhanced_error_evaluation_lb.htm&release=264.0.0&type=5)**  
    If an exception is thrown during an in-cart promotion evaluation, the evaluation is aborted and any calculated discount is returned. This enhancement lets shoppers proceed to checkout with all applied discounts. We also enhanced the validation process to reduce unexpected failures. All failures are logged in Log Manager.
- **[New Product Attributes for Price Per Unit Feature](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_w7743292_ppu_attributes_lb.htm&release=264.0.0&type=5)**  
    You can now display two new product attributes for shoppers on the product display and product list pages: unit quantity and unit of measurement. These attributes let shoppers compare the value between similar products of varying quantities.