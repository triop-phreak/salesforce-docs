---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3907bd8356e5dbb0a1b6a972942da2c24133c4c22a58a972fd8e563c387c353
title: Layout Inheritance within the Object Type Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_layout_inheritance_within_the_object_type_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_layout_inheritance_within_the_object_type_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cd403ccb41021a77f88bb52ecf9c668fdc104f1abd0496057474f0560766634
description: Similar to Salesforce page layouts, object type layouts allow you to control the layout and organization of an object type’s attributes and fields. New objects subtypes and products inherit the layout from the object that they're associated with.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Layout Inheritance within the Object Type Hierarchy

Similar to Salesforce page layouts, object type layouts allow you to control the layout and organization of an object type’s attributes and fields. New objects subtypes and products inherit the layout from the object that they're associated with.

## Object Type Layouts

Using object type layouts, you can customize layouts for each class of product, so that the attributes and fields displayed at design-time are different. For example, displayed attributes and fields for a SmartPhone are different than for a backpack.

An object type layout is made up of facets, sections, and section elements:

- A facet appears on the left navigation menu, and it contains sections and section elements.
- A section is essentially a container for a Visualforce page, and a section can have either a standard field layout view type or a custom view type. Salesforce provides several common custom view types, and customers can create their own custom view types by creating custom Visualforce pages.
- Section elements are fields or attributes that are grouped in sections.

## Layout Inheritance

Unlike the attribute and field dynamic inheritance model, object type layouts use a “hybrid” inheritance model. When a new object subtype is created, the Product Console creates a new layout for the object subtype via a deep copy. What this means is that any subsequent changes to the object supertype’s layout are not replicated down the hierarchy after initial creation. This allows you to change the layout, adding or deleting fields for each object type, without having to worry about your layouts being altered with the additions of any fields on the object supertype.