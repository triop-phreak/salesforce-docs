---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a629d46942cbf26f227f6bb45b8cca176ef3b4753d20129d2282da5feddaf9e9
title: Adding New Fields to Object Types in the Shared Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_adding_new_fields_to_object_types_in_the_shared_catalog_136002.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_adding_new_fields_to_object_types_in_the_shared_catalog_136002.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63b96d1b4dd8646fcfc345fd0d871de6095dbf3a13cae9dffb52a618d11c2ce5
description: When new fields are added to the data model, as in the case of the new product selling period fields, they must be manually assigned to existing object types and the object type layouts must be updated as well. Once the object types have been updated, all of the products linked to that object type will automatically inherit and display the new fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adding New Fields to Object Types in the Shared Catalog

When new fields are added to the data model, as in the case of the new product selling period fields, they must be manually assigned to existing object types and the object type layouts must be updated as well. Once the object types have been updated, all of the products linked to that object type will automatically inherit and display the new fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This topic is only for customers upgrading from Summer '18 to Fall '18.

To add new fields to object types in your shared catalog, you will need to:

1. [Assign the new fields to the top object types in your hierarchyAdding New Fields to Object Types in the Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_t_adding_new_fields_to_object_types_in_the_shared_catalog_136002.htm&release=264.0.0&type=5 "When new fields are added to the data model, as in the case of the new product selling period fields, they must be manually assigned to existing object types and the object type layouts must be updated as well. Once the object types have been updated, all of the products linked to that object type will automatically inherit and display the new fields.").
2. Add the new fields to each object type's layoutAdd the New Fields to Each Object Type's Layout.