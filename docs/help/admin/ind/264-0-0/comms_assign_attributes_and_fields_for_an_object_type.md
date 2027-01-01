---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2dfb0e5fcc2ee8c53176895ec24f6321cdb7a11d0a1a17496a4ca71573bbc8b
title: Assign Attributes and Fields for an Object Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_assign_attributes_and_fields_for_an_object_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_assign_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc2e12d12399ec73c5101adff3ce47b6a352ed33cf555208f4a301581b80e482
description: You can create attributes to define the characteristics of products. Each attribute is associated with an attribute category. The association of an attribute to an Object type or product is called Attribute Assignment. You assign attributes to a product Object type and these attributes are later inherited by the child object types when you add them.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Assign Attributes and Fields for an Object Type

You can create attributes to define the characteristics of products. Each attribute is associated with an attribute category. The association of an attribute to an Object type or product is called Attribute Assignment. You assign attributes to a product Object type and these attributes are later inherited by the child object types when you add them.

You can only assign attributes and fields that you have previously created. For guidelines on when to use fields vs. attributes, refer to [Attributes vs. Fields](https://help.salesforce.com/s/articleView?id=ind.comms_attributes_vs__fields.htm&release=264.0.0&type=5 "When defining product properties, you can use attributes or fields. The choice depends on how you plan to implement property data during order capture.").

1. In the Product Console, under **Metadata**, click the search icon next to Object. Click the **Base Object type**.
2. Select the object. For example, Product2 object.
3. Click the **Object types** facet.
4. Select the object type to which you want to assign attributes and fields. For example, SmartPhone Product spec.
5. Click the **Assign Attributes/Fields** tab.
    
    The attributes and fields that can be assigned to the Object type appear on the right side.
6. Select the attributes and fields by selecting the corresponding checkboxes.
7. Click **Assign**.
    
    EPC assigns the selected attributes and fields to the base object type.
8. When you add an attribute to an existing object type that is associated with products, run the EPCProductAttribJSONBatchJob job.
9. If an associated product has at least one attribute with an override, run the EPCFixCompiledAttributeOverrideBatchJob.

[Define the Layout for an Object Type in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_the_layout_for_an_object_type_in_the_product_console_174143.htm&release=264.0.0&type=5 "An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Objects types are like Salesforce record-types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.")