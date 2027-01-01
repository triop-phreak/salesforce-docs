---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7cee4acc19a1e31c928b8eb51d319ad2f40c42bb2d48f1f6f4a94f1db8e058
title: Product-Level Attribute Inheritance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_level_attribute_inheritance_604245.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_level_attribute_inheritance_604245.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9002b1667b92988b6d1adf9045367305cbb6fe74e30dae6de47e3ff573cc3cc7
description: You can set attributes at the product level of a product class (that is, on the attribute tab on the product class spec). All product models you create based on that product class inherit these attributes.
products:
  - Insurance
release: "264"
---
# Product-Level Attribute Inheritance

You can set attributes at the product level of a product class (that is, on the attribute tab on the product class spec). All product models you create based on that product class inherit these attributes.

You can add attributes to a product model that's based on a product class.

You cannot delete attributes from a product model that are inherited from a product class.

You cannot change these configuration choices on product-level attributes inherited from a product class:

- Value Data Type
- Second field of Value Data Type
- Is Configurable
- Attribute Group Type

You can make these changes to product-level attributes inherited from a product class:

- Value
- Value Description
- Is Hidden
- Rating
- Tax and Fee Rating Attribute
- Rating Attribute Use
- Rating Input/Output Mapping
- Tax and Fee Rating Attribute Use
- Tax and Fee Rating Input/Output Mapping

You can revert any changes you made to product attributes. When you click revert, the attribute reverts to the configuration and rules on the product class.