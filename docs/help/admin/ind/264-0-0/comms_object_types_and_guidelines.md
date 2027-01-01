---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91c12f347ed759633238d080d7fab630e036b5b0909cc8dfcad81b9e175a377a
title: Object Types and Guidelines (Communications)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_object_types_and_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_object_types_and_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14628436054692a140555b49a2d2be6075644fd2f8668d67bee97a7c5872219a
description: An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Object types are like Salesforce record-types but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Object Types and Guidelines (Communications)

An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Object types are like Salesforce record-types but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.

## Object Types Inheritance

Object types support hierarchy inheritance, which allows you to create objects such as a mobile device with attributes like brand, capacity, and color that are common among mobile devices. From the object type, you can create a child object type, such as an iPhone, and assign specific attributes, such as color. Any product linked to the iPhone object type will automatically inherit the iPhone attributes from the mobile device parent object type as well as any iPhone-specific attributes of the iPhone child object type.

Object types support hierarchy inheritance. From the object type, you can create a child object type, and assign specific attributes. Any product linked to the object type will automatically inherit the attributes from the parent object type as well as any attributes of the child object type. When using Product Console, the inherited attributes by the child object type must be overridden to reflect in the product referencing the child object type. For example, in the diagram below, the Unit Rate Component object type inherits attributes from its parent object type, Commodity Component, and its grandparent, Base Commodity.

For CME 246 or earlier, manually override attributes within the product itself (using dummy values or changing existing values). For versions after CME 246, use the EPCAddMissingAttributeAssignment job to automatically fill-in missing inherited attributes.

Salesforce Industries Communications, Media, and Energy (CME) object types are designed as an "Is A" inheritance architecture, meaning you can create relationships between abstractions, where one object type is a subtype of another object type. The first level of abstraction is known as an object type, and the subsequent levels are known as subtypes. When you apply this relationship to a product, you create a relationship consisting of a product instance.

![An example of internet services objects and an office internet solution product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_object_types_hierarchy_sample.png)

![An example of base objects for base appliance, base commodity, and base service with child objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/energyobjecttypes.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You must add attributes or fields to the layout. Otherwise, they are not displayed when you create new products from the object type.

When defining object types and their inheritance:

- We recommend creating a _base object_ during the initial setup. This is your product catalog’s prime object from which all the other objects descend, and should include all the fields (but not attributes) in the product catalog.
- You can then create child object types for all the product classes and all the products in your catalog, and they inherit the layout of the base product and all the associated fields and attributes.
- You create the layout for the base product manually.
- An object subtype inherits the layout via deep copy, but any subsequent changes to the parent object type’s layout are not replicated down the hierarchy after initial creation. This allows you to change the layout, allowing you to add or delete fields for each object type without altering the layout with the addition of any fields on the parent object type.
- Inherited attributes and fields cannot be deleted but must be unassigned from the parent object type. Attributes are specific to products and classes of products and cannot be removed.
- New attributes and fields assigned to an object type are inherited dynamically by its subtypes. If you assign new attributes to an object type, all object subtypes and products linked to the object type hierarchy are dynamically assigned those attributes.

## Guidelines for Creating Object Types

- Each object type can have only one layout.
- Each layout has sections and elements.
- The General Properties facet can have different sections to organize your elements.
- You can add metadata.
- Attribute Category is not hard-coded, so you can define it any way you want.

## Related information

[Create Object Types in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&language=en_US)