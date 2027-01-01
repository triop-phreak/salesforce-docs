---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e96980d61c8f375eb8a69903f4388312278de847334d6eaa15d0440f7bf8e23d
title: Variation Attribute Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_variation_attribute_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_variation_attribute_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b6dff88fbb9c62d7e18e3ed92355d76285b35cd37c131a5c8a89d29d1c6fd2
description: Define B2C Commerce variation products for a base product by creating a variation attribute.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Variation Attribute Values

Define B2C Commerce variation products for a base product by creating a variation attribute.

While all products can share an attribute, such as color, the actual values of the attribute can differ depending on the product. For example, not all products are available in the same colors. A variation attribute uses an attribute definition, such as color, and a list of values for that attribute, such as red, blue, and green. If you define a shared variation attribute, use the same values for any number of products. If you define a local variation attribute, the values are only available in the product in which they’re defined.

Base products A and B use the Winter Colors shared variation attribute values. Base product C has a local variation attribute with a different color set that can only be used with that product. Shared variation attributes are defined at the catalog level. Each base product can only have one set of values for each variation attribute. For example, one set of colors for the product. For this reason, only select one variation attribute (Winter Colors) based on a specific attribute definition (color) for a base product.