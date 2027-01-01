---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4317f50eaec29c8e21ce562285606a4c67250a9824ef575d89cbffb01b8cf3d5
title: Create Object Types in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_object_types_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b205162da09c15515470170aeec9c8a8f65f1a48d2bf65924cb2b556c00abf53
description: An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Object Types in the Product Designer

An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.

With an object type's layout, you control the layout and organization of its attributes and fields. A layout has one or more sections, and each section has attributes or fields.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Object types are internal classifications of products. Object types differ from specifications in two key ways:

- Object types are used in EPC but not by order capture.
- Product specifications have cardinalities while object types don’t.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Smart Device Object and Child Objects

To model smart phones and wearables, Monique creates a Base Product object type for all object types. She creates a child object type named Smart Device, which can be the parent for a variety of object types. In this case, Monique creates two children of the Smart Devices object: Smart Phone and Smart Wearable.

The following diagram shows the objects that Monique creates.

![objects that Monique creates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_object_product_offer_hierarchy_phone_sample.png)

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Base Commodity Object and Child Objects

To model Energy offers, standing charges, and unit rates, Monique creates a Base Commodity object for all Commodity products. She creates child objects named Commodity Offer and Commodity Component, which can be the parent for a variety of products. In this case, Monique also creates two child objects of the Commodity Component object: Standing Charge Component and Unit Rate Component.

The following diagram shows the objects that Monique creates.

![objects that Monique creates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/energyobjecttypescomponents.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Don’t create child object types until you define attributes, fields, and layouts for the base object type. This order ensures the children inherit the basic settings, which you can later modify.

## What's Next

[Define an Object Layout with Fields and Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_an_object_layout_with_fields_and_attributes_in_product_designer.htm&release=264.0.0&type=5 "Use this procedure for new object types (not for the Product2 Object). An object type's layout has sections, which contain attributes and fields that you can sequence. You can modify inherited sections and create ones for child objects. For each section, you can define the number of columns (one or two) and the movement direction when the tab key is used (up-down or left-right).")

- **[Object Types and Guidelines (Communications)](https://help.salesforce.com/s/articleView?id=ind.comms_object_types_and_guidelines.htm&release=264.0.0&type=5)**  
    An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Object types are like Salesforce record-types but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.
- **[Create an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type.htm&release=264.0.0&type=5)**  
    An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.
- **[Define an Object Layout with Fields and Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_an_object_layout_with_fields_and_attributes_in_product_designer.htm&release=264.0.0&type=5)**  
    Use this procedure for new object types (not for the Product2 Object). An object type's layout has sections, which contain attributes and fields that you can sequence. You can modify inherited sections and create ones for child objects. For each section, you can define the number of columns (one or two) and the movement direction when the tab key is used (up-down or left-right).
- **[Apply Attributes to an Object in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_apply_attributes_to_an_object_in_product_designer.htm&release=264.0.0&type=5)**  
    When you create an attribute, you can specify the objects to which the attribute applies. Use this procedure if you created an object after you defined an attribute or if you didn't assign objects when you created the attribute.