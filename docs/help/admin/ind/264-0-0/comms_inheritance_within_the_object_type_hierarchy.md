---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ac5f55abc9c1b812d15a0927d271a1d35f0ebdff1669fd268a750e729964b4
title: Inheritance Within the Object Type Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_inheritance_within_the_object_type_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_inheritance_within_the_object_type_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1efeea9f4c39b0533816927660dc964a31cd3d59e8b376a54660e3f00af6d15c
description: A product object type is a reusable entity that has a common set of fields, attributes, and layouts for all the linked products. Vlocity object types are designed with an inheritance type architecture where a child object type inherits the layout of the parent product, along with all the associated fields and attributes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Inheritance Within the Object Type Hierarchy

A product object type is a reusable entity that has a common set of fields, attributes, and layouts for all the linked products. Vlocity object types are designed with an inheritance type architecture where a child object type inherits the layout of the parent product, along with all the associated fields and attributes.

In the object type hierarchy, attribute inheritance is dynamic where new attributes and fields assigned to an object type are inherited dynamically by the nested object types. The following image illustrates the attribute inheritance in the object type hierarchy. In this example, the SmartPhone attributes, Brand, Color, Capacity and so on are inherited by the subtype SmartWatch.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_att_inheritance.png)

You should not delete the inherited attributes and fields from the nested object types. Instead, you must unassign or deactivate them in the parent object type.

The object type layouts use a different inheritance model. Layouts help you organize attributes, fields, and custom elements into facets and sections. When you create a new nested object type, Vlocity Product Console creates a new layout for the nested object type via a deep copy. The new layout is a copy of the parent object type layout and contains all the associated fields and attributes. However, any subsequent changes to the parent object type layout will not be replicated down the hierarchy. That is, the nested object type layouts remain unchanged. This allows you to modify the object type layout, without having to worry about the nested object type layouts being altered with the addition or deletion of fields from the parent object type layout.