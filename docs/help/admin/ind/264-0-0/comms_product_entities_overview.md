---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40b4743decc47e69af62fd076ceb544b01a31d1ea057efaf442e0ec0d5c50a49
title: Product Entities Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_entities_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_entities_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be08305165e4983576e589921f1e63f9e0f4045ed453f91d08b452833c10ddd
description: Before creating products in Vlocity Product Console, you must understand the following product entities, their dependencies, and the order in which you must create them.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Entities Overview

Before creating products in Vlocity Product Console, you must understand the following product entities, their dependencies, and the order in which you must create them.

- Object Types
- Product Specifications
- Picklists
- Attributes
- Product bundles

- **[Product Object Types in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_object_types_in_epc.htm&release=264.0.0&type=5)**  
    Product object types help you streamline your product catalog by creating classes of products that have similar characteristics. A product object type is a reusable entity that describes a common set of fields and attributes as well as the layouts for all linked products. You can use object types to group products with similar characteristics to ensure consistent behavior and application of rules.
- **[Product Specifications in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_specifications_in_epc.htm&release=264.0.0&type=5)**  
    A product (or product specification) is a fundamental entity for which you define parameters (attributes or fields), such as bundling, pricing rules, fulfillment rules, and compatibility rules.
- **[Product Attributes in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_in_epc_2.htm&release=264.0.0&type=5)**  
    Products may or may not have attributes, which you can use in Industries CPQ to customize a product, to filter products to find the right one for customers, or to set pricing for a product.
- **[Product Bundles and Cardinality in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_bundles_and_cardinality_in_epc.htm&release=264.0.0&type=5)**  
    A product bundle is a set of products sold together. Products are bundled using a “Has-A” Containment relationship as either a child or a realization. A product can have one or more product child items (or PCIs), and you can define cardinality for each. PCIs can be a single product or a product bundle, which allows you to create product bundles within product bundles.
- **[Types of Products in a Bundle in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_types_of_products_in_a_bundle_in_epc.htm&release=264.0.0&type=5)**  
    When adding products to a bundle, you can mark them as optional, required, or virtual.