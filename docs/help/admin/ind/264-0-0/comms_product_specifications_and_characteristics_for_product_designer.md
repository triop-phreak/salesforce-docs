---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c70498f41cb3dbb177bf80dc1797272268a3c440747dd8ab93f3a65771684162
title: Product Specifications and Characteristics for Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_specifications_and_characteristics_for_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_specifications_and_characteristics_for_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f500ec87aaa866d77b8257f3d125c6bd9c21ae6e5e4fb14d243e69ab1fe97754
description: A product specification is a fundamental entity for which you define parameters (attributes or fields), such as bundling, pricing rules, fulfillment rules, and compatibility rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Specifications and Characteristics for Product Designer

A product specification is a fundamental entity for which you define parameters (attributes or fields), such as bundling, pricing rules, fulfillment rules, and compatibility rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Specification type matching in bundles is enforced. This means that if the parent product in a bundle is a service, the child products must also be services. This is mainly useful for ​Salesforce Industries Communications, Media, and Energy, but it is enforced for Energy & Utilities Cloud as well.

A product specification is an actual product that you plan to sell. Before you can define a product specification, you must have a corresponding object type. A product specification inherits all the attributes of the object type. For example, the iPhone specification has all attributes defined for the smartphone object type (such as brand, finish, and capacity).

![Example of product offers and product specifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_product_specs_overview.png)

You can create many product specs from the same object type, but each product specification can only be associated with one object type.

![Example that shows a parent ObjectType can have multiple child product specifications but a product specification can have only one parent ObjectType.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_objecttype_product_specs.png)

## Types of Specifications

The following specification types are available:

- Product Specification — Specifies the details of a product. An example of a product specification is a iPhone with attributes such as phone model, color, storage, size, and operating system.
- Offer Specification — Specifies a product that is available to clients for purchase and has the pricing information.
- Service Specification — Specifies the details of a Customer Facing Service (CFS). An example of a service specification is an Internet service for which you can define parameters, such as upload or download speed, broadband type ( ADSL or Fiber), and so on.
- Resource Specification — Specifies the resources needed to implement the Customer Facing Service (CFS). For example, an IP port address, or a router.

You can use the Product Console to create a new Object Template for defining Product Specifications, Customer facing Services, Resource Facing Specifications and Offer Specifications with attributes, fields and layouts configurations.

- **[Create Product Specifications in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5)**  
    A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.
- **[Configuration for Offer Specification Realization](https://help.salesforce.com/s/articleView?id=ind.comms_configuration_for_offer_specification_realization.htm&release=264.0.0&type=5)**  
    Product specifications and offers can be simple (stand-alone) or part of a bundle. Offers can be associated with object types or product specifications.
- **[Override Product Specifications from an Offer](https://help.salesforce.com/s/articleView?id=ind.comms_override_product_specifications_from_an_offer.htm&release=264.0.0&type=5)**  
    In the Structure view of an offer, you can override the group and local cardinality and the attributes of root and child product specifications and offers. These overrides apply within the context of the offering bundle.