---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52b85bad6cf0023dc0444a24839ff105a1cc3fa08d7059afe179840d3bb8ae55
title: Linear Relationships Between Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_inear_relationships_between_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_inear_relationships_between_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 318b956677839ff125be5630728d0526dc6baefa00bd0f45d204db6879a9359d
description: A Linear Relationship is a product modeling pattern designed for complex Enterprise Products. It provides an alternative to traditional hierarchical modeling, streamlining the process and reducing the complexities often found in hierarchical structures.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Linear Relationships Between Products

A Linear Relationship is a product modeling pattern designed for complex Enterprise Products. It provides an alternative to traditional hierarchical modeling, streamlining the process and reducing the complexities often found in hierarchical structures.

With linear relationships, each product can have an independent lifecycle. They offer a simpler and more flexible ordering experience and support the creation of multiple and parallel change orders. With hierarchical relationships, the entire hierarchy has to be selected and configured during Move, Add, Change, Delete (MACD), and it's impossible to create parallel change orders.

Linear relationships enable a simplified experience when associating relationships across the entire enterprise quote or enterprise order. You can bulk associate relationships for multiple lines or members and automate association based on cardinality and available selections.

![Linear product design](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/linear_product_design.png)

When a product's functionality depends on another product, the product admin creates a linear relationship between the two products. After adding the related products to the Cart, they can be linked or de-linked. For example, the admin can create a linear relationship where the Unlimited Data Add-on product relies on the Business Postpaid Pro Plan product. A sales agent can then add both the Unlimited Data Add-on and the Business Postpaid Pro Plan to the cart and link them. To implement the Linear Relationship functionality in the CPQ Cart, see [Relies On Product Relationships in Industries CPQ](https://developer.salesforce.com/docs/industries/cme/guide/relies_on_capability.html)

- **[Create a Linear Relationship](https://help.salesforce.com/s/articleView?id=ind.create_a_linear_relationship.htm&release=264.0.0&type=5)**  
    Linear relationships provide a simpler and more flexible ordering experience. For example, product admins can set the relationship type to Relies On to create connections between devices and/or add-ons and a plan, allowing sales agents to easily link them.
- **[Attribute Propagation for Pricing in Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.attribute_propagation_for_pricing_in_linear_relationships.htm&release=264.0.0&type=5)**  
    Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The user can define how propagation occurs at runtime by using a specific syntax when creating the product relationship.
- **[Reverse Cardinality](https://help.salesforce.com/s/articleView?id=ind.reverse_cardinality.htm&release=264.0.0&type=5)**  
    Reverse Cardinality enables product designers to specify the number of Source Product instances that can rely on a Target product instance within a Relies On relationship. In reverse cardinality, users can define how many source product instances rely on a target product instance.