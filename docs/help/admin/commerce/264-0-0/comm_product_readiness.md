---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46bd53c19e08f5962b004b9637f20629010005540ba9ee0885391bdbfec0cb9c
title: Product Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_readiness.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_readiness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 745cad429e96b497d40ef484ce5b70861018244870a9c53f4ef43ace8b06471f
description: Improve your customers’ shopping experience with a comprehensive, consistent level of detail for all products on your B2B storefront. Use Product Readiness to find any products that are missing important elements that can make the product difficult for a customer to understand and purchase. Ensure that all the products in a catalog are storefront ready before you set the catalog to live.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Readiness

Improve your customers’ shopping experience with a comprehensive, consistent level of detail for all products on your B2B storefront. Use Product Readiness to find any products that are missing important elements that can make the product difficult for a customer to understand and purchase. Ensure that all the products in a catalog are storefront ready before you set the catalog to live.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Users without admin permissions only have a limited view of the Product Readiness details. To view the complete details, contact your Salesforce admin.

When you run readiness on a catalog, all the products in that catalog are compared to a set of default rules, which act as criteria for ready products.

- At least one list image
- At least one detail image
- A description
- A SKU
- At least one category

Product Readiness can also recommend categories for your products. To see these recommendations in the Product Readiness details, enable Category Recommendations when configuring Product Readiness.

These rules are part of the default rule set that we provide. You can’t add, remove, or edit rules in the default rule set. To change the criteria for readiness, create a custom set of rules to use instead.

#### See Also

- [Manage Product Readiness for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_product_readiness.htm&release=264.0.0&type=5 "Product Readiness is available in the Product Workspace. Anytime a custom rule set is enabled or disabled, build an initial score for your catalogs.")
- [Prepare Your B2B Store Catalog with Product Readiness](https://help.salesforce.com/s/articleView?id=commerce.comm_prepare_catalog_product_readiness.htm&release=264.0.0&type=5 "Before activating your catalog, run Product Readiness. After checking all products in the catalog against the default rule set, Product Readiness displays which products still need some attention.")
- [Custom Rules for Product Readiness](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_custom_readiness_rules.htm)