---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57e22a9a1879a80161513e6c609828ca6a725843351d7423cdb887a7bddbb37
title: Explicit Product Recommendations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_explicit_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_explicit_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1c9873a9f02ad42d7d99bb8a093d5c3c17b9851c02323dad8f99f5c66b65d6
description: In B2C Commerce, explicitly select which products appear together and how the storefront identifies the pairing, which stays until you change it. Link a source, such as a product or a category, to one or more targets, and assign a type such as cross-sell or up-sell.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Explicit Product Recommendations in B2C Commerce

In B2C Commerce, explicitly select which products appear together and how the storefront identifies the pairing, which stays until you change it. Link a source, such as a product or a category, to one or more targets, and assign a type such as cross-sell or up-sell.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A source can be a product, a category, or a product set. A target can be a product or a product set. The type tells the storefront about the pairing. Cross-sell means related products, and up-sell means more expensive products. For example, define multiple types of cross-sells and categorize them as family products, complementary or accessory products, or competing products.

The storefront uses the type when it shows the pairing. Shoppers can see these placements on the home page, category display pages, product detail pages, and the shopping cart. These product placements can appear under labels such as _What's New_, _May We Also Recommend_, _You Might Also Like_, and _Best Sellers_.

To generate related-product lists from catalog and shopper data instead of choosing each pairing, see [Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_site_recommendations.htm&type=5&language=en_US).

- **[Missing Types for Explicit Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_special_cases_of_recommendations.htm&release=264.0.0&type=5)**  
    In B2C Commerce, Business Manager uses **Recommendation Type** values when you create or filter pairings. If those values are missing, or if a source or target is no longer in the catalog, the pairing still appears.
- **[Create Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_recommendations.htm&release=264.0.0&type=5)**  
    In B2C Commerce, create a pairing from a product or category to one or more target products in Business Manager. Shoppers see the recommended products in the storefront.
- **[Change Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_sort_delete_explicit_recommendations.htm&release=264.0.0&type=5)**  
    In B2C Commerce, edit a pairing, change the order of its targets, or delete it in Business Manager. Shoppers see the pairing until you change it.