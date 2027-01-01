---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f578b86601f8efdc022c4eea3786ea0320cf8f52ce762b8cfd12e2151c252d4
title: Pricing and Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_pricingpromotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_pricingpromotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91b1ea3c8dae21213cf2e4c2b505cbbfcb835074efc4dcb500e6ee30363d61e1
description: Review the new B2C Commerce Pricing and Promotions enhancements in the 20.1 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pricing and Promotions

Review the new B2C Commerce Pricing and Promotions enhancements in the 20.1 release.

- **[Promotions Qualified by Child Categories No Longer Triggered by Configured Categories](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6812919_child_categories_dont_qualify_promotions_lb.htm&release=264.0.0&type=5)**  
    When a promotion's qualifier uses the "is child of" operator for a configured category, the promotion is only triggered by child categories of that configured category. Previously, the promotion was also triggered by the configured category.
- **[Create SourceCodeGroup API Deletes Trailing White Space](https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6765773_api_deletes_trailing_space_lb.htm&release=264.0.0&type=5)**  
    The OCAPI Data API, Create SourceCodeGroup, now deletes trailing white space after the id parameter of a source code group.
- **[Select Categories as Promotion Qualifiers](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_3_w7018273_categories_as_promo_qualifiers_je.htm&release=264.0.0&type=5)**  
    Merchants can use a category as a promotion qualifier. Previously, when a merchant attempted to specify a category as a qualifier, they received a blank popup.
- **[Ad Hoc Coupon Line Items Aren't Flagged Erroneously](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6941316_adhoc_coupons_lb.htm&release=264.0.0&type=5)**  
    When a shopper adds an ad hoc coupon to a cart, "Invalid Coupon" no longer shows and the shopper can complete their purchase.