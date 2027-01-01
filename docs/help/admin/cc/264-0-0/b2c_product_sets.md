---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e147ce75f9f61fc7973a4fd0a7416a6d436f9399e68c2b328a3a4888a3880250
title: Product Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822f8e2e4abbffec4d2846c3a843372845ca341ef44550249015d2d4bb824ffd
description: With B2C Commerce, you can represent a group of products to appear on a storefront as a product set. The customer can purchase the entire set of products or one of its elements.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Sets

With B2C Commerce, you can represent a group of products to appear on a storefront as a product set. The customer can purchase the entire set of products or one of its elements.

A product set can have its own display attributes, such as name and images, and can be assigned to categories. Product sets can also have recommendations. A product set can contain zero, one or many products, and other product sets. (Create an empty product set to populate later.) In the B2C Commerce structure, a specific catalog owns a product set (just like a product). A product set can be assigned to any number of categories. It has a primary category and a classification category.

Product sets can be positioned explicitly in a category, along with other product sets, and regular products. B2C Commerce includes searchable product set attributes in the search index. Rebuild or update the search index to make these changes available in the storefront.

Manage product sets via import. A product set can be imported and exported. B2C Commerce imports product sets as an element of a catalog import/export.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you see unavailable fields, you have read-only permission. Search for products and view product data, but you can't change them. If you have mixed permission to access one module (via different roles), B2C Commerce grants the higher-level access. See your administrator if you require write access.