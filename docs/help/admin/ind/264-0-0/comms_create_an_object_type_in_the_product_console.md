---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76c55967629386a8e363db859fed80aaad06846898d07642dc4e5f6e74a10871
title: Create an Object Type in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_object_type_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0a94c554be8b265768cefd118a3d4d0c35af8928937968e8505ede19fdafcc6
description: A base object type that you create serves as a template that stores configuration of attributes, fields, and layouts. When you create object subtypes, they inherit configuration of the base object's layout, fields, and any attributes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Object Type in the Product Console

A base object type that you create serves as a template that stores configuration of attributes, fields, and layouts. When you create object subtypes, they inherit configuration of the base object's layout, fields, and any attributes.

You can modify this configuration for each object type. But you must modify it before you create object subtypes, so that they inherit the new modified configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not create child product types until you define attributes, fields and layouts for the Base Product type, so that the children inherit the basic settings, which you can later modify.

1. In the **Vlocity Product Console**, in the **Metadata** section, click the search icon next to **Object**.
2. In the **Search Object** page, click search.
3. Click the pen icon next to the **Product2 Object**.
4. In the left menu, click **Object Types**.
5. Click **New Object Type**.
6. In the **General Properties** area, enter the name of the base object, for example, Base Object Type.
7. When creating a base object type, leave the **Parent Object Type** field empty. For an object subtype, from the **Parent Object Type** field, select the base object type that you have previously created.
8. In the **Effectivity** area, select the **Active** checkbox and optionally define the effective from and effective until values.
9. Click **Save**.

[Assign Attributes and Fields for an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_assign_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5 "You can create attributes to define the characteristics of products. Each attribute is associated with an attribute category. The association of an attribute to an Object type or product is called Attribute Assignment. You assign attributes to a product Object type and these attributes are later inherited by the child object types when you add them.")