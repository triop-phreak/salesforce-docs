---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f590a36a254d0fe907961f120eeb4712531f2c1e73f2bbca82de5d7922f1705
title: Product Variations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_variations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_variations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e29f53c355b246e8a20642d7dcf241e30c5a0c4770b43ef994234b92a8d120
description: Most products are available in a variation of sizes or colors. B2C Commerce represents all variations as a single product, called a base product.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Variations

Most products are available in a variation of sizes or colors. B2C Commerce represents all variations as a single product, called a base product.

## What Is a Product Variation?

Each base product has variation attributes that determine how a product varies. For example, a shirt base product can have size and color as variation attributes. A shoe base product can have size, color, and width as variation attributes.

![Diagram of product variations with a base product and variation attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_products_product_variations_2.png)

- A base product represents all possible variations.
- A variation group represents a subset of values, such as all blue shoes in any size.
- A variation product is a single product with specific values for all variation attributes. For example, a shoe that is blue, size 10, and width A. A variation product is a real product that has attributes in addition to the variation attributes, such as SKU, name, description, images, and price.

With variation products, you can:

- Define variation values per base product
- Overwrite the localized display names of variation values per base product
- Control the sort order of variation values per base product
- Visualize variation values in the storefront (for example, color swatched and Scene7 URLs)

Base product, variation groups, and variation products are all separate product types. However, variation groups and variation products must be associated with a base product. Often, you don't want to sell all possible variation products. You create variation products for each product that you want to sell and assign them to the base product. For example, you only want to sell size 2 and 3 in red and blue. You create four variation products (red-2, red-3, blue-2, blue-3) and assign them to the base product.

It isn't possible to purchase a base product, because it includes all possible variants. A variation group can be purchased as a product, and can function similarly to a product set. When a variation group functions as a product set, the products to purchase are the individual variation products in the group.