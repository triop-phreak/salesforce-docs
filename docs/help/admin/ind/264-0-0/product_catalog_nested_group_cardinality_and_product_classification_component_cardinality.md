---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1be709227373627f79a286e167281db2f07ac43933014d0c5435c3421f981ba2
title: Nested Group Cardinality and Product Classification Component Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_nested_group_cardinality_and_product_classification_component_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_nested_group_cardinality_and_product_classification_component_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79177a46b5e7c11d3d516c96db92c164ea2278206f3fb158a55754728fca3a4f
description: You can add product classification components only under a product group component. The product group component and the product classification component each have their own cardinalities.
products:
  - Revenue Cloud
release: "264"
---
# Nested Group Cardinality and Product Classification Component Cardinality

You can add product classification components only under a product group component. The product group component and the product classification component each have their own cardinalities.

Here's an example that demonstrates how the group, nested group, and product classification cardinality determine how many products you can add in your cart at run time.

![Mirrored Wardrobe classification under a nested group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_class_under_nested_group.png)

In this example, we have a parent group called Wardrobes. Mirrored Wardrobes, Sliding Wardrobes, Open Wardrobe, Fitted Wardrobe, and Corner Wardrobe are child groups of the Wardrobes parent group. Here's the cardinality of the Wardrobes parent group:

- Minimum number of components: 1
- Maximum number of components: 4

At run time, users can select products from a minimum of 1 child group and select products from a maximum of 4 child groups from the 5 available child groups. Let’s assume that a user selects the Mirrored Wardrobes child group.

Mirrored Wardrobes is a nested child group. This nested group has a product classification called Mirrored Wardrobes. Double-door wardrobe, three-door wardrobe, four-door sliding wardrobe, and four-door swing wardrobe are four products based on the Mirrored Wardrobe product classification.

Here's the cardinality for the Mirrored Wardrobes product classification:

- Minimum number of components: 2
- Maximum number of components: 4

At run time, users can select a minimum of 2 products based on the product classification and a maximum of 4 products. Let’s assume that a user selects the double-door wardrobe and the four-door swing wardrobe.

Mirrored Wardrobe Classification (Product Classification Component)

- Minimum Quantity: 1
- Maximum Quantity: 2
- Default Quantity: 1

At run time, users can select a minimum of one instance of the product and a maximum of 2 instances of the product. That means that a user can select a minimum of 1 double-door wardrobe and a maximum of 2 double-door wardrobes. Similarly, the user can select a minimum of 1 four-door swing wardrobe and a maximum of 2 four-door swing wardrobes.