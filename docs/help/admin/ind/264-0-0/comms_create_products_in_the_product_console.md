---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 735b76e4aa2cd50aff0f6938356c0ba6250a33c7c77c69c4ba5a862b5b33cd14
title: Create Products in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_products_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_products_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d55b207ab02ede0d1d08114bb5a4fd8c5b4497bf460d9efaa98793aa70a3a16
description: With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Products in the Product Console

With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.

Before You Begin

- [Create a Price Book](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_price_book.htm&release=264.0.0&type=5 "Every price list must be associated with a price book in Salesforce. You can associate multiple price lists with the same price book. If you don't have a price book to use, you must create one.")
- [Create New Product Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_product_attribute_categories.htm&release=264.0.0&type=5 "Attribute categories group attributes. They also appear as headings at run time in Industries Cart’s Filter and Configuration windows. Attribute categories are required to create product attributes. The type of attribute is defined at the Attribute Category level. You must create Attributes Categories before adding new attributes to the category.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Complete the following tasks in the specified order.

1. [Create a Picklist](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_picklist_in_the_product_console.htm&release=264.0.0&type=5 "A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.")
2. [Create Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.")
3. [Create an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type_in_the_product_console.htm&release=264.0.0&type=5 "A base object type that you create serves as a template that stores configuration of attributes, fields, and layouts. When you create object subtypes, they inherit configuration of the base object's layout, fields, and any attributes.")
4. [Assign Attributes and Fields to an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_assign_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5 "You can create attributes to define the characteristics of products. Each attribute is associated with an attribute category. The association of an attribute to an Object type or product is called Attribute Assignment. You assign attributes to a product Object type and these attributes are later inherited by the child object types when you add them.")
5. [Define Page Layout for an Object TypeDefine the Layout for an Object Type in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_the_layout_for_an_object_type_in_the_product_console_174143.htm&release=264.0.0&type=5 "An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Objects types are like Salesforce record-types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.")
6. [Create a Product Specification](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_specification_in_the_product_console.htm&release=264.0.0&type=5 "You create product specifications from the object types. All fields, attributes, and layouts defined at the object type level are inherited by product specifications. For product specifications, you set values for the attributes and fields defined for the object type.")

- **[Create a Price Book](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_price_book.htm&release=264.0.0&type=5)**  
    Every price list must be associated with a price book in Salesforce. You can associate multiple price lists with the same price book. If you don't have a price book to use, you must create one.
- **[Create New Product Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_product_attribute_categories.htm&release=264.0.0&type=5)**  
    Attribute categories group attributes. They also appear as headings at run time in Industries Cart’s Filter and Configuration windows. Attribute categories are required to create product attributes. The type of attribute is defined at the Attribute Category level. You must create Attributes Categories before adding new attributes to the category.
- **[Create a Picklist in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_picklist_in_the_product_console.htm&release=264.0.0&type=5)**  
    A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.
- **[Create Attributes in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5)**  
    A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.
- **[Create an Object Type in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type_in_the_product_console.htm&release=264.0.0&type=5)**  
    A base object type that you create serves as a template that stores configuration of attributes, fields, and layouts. When you create object subtypes, they inherit configuration of the base object's layout, fields, and any attributes.
- **[Change the Product Attribute Display Sequence in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_change_the_product_attribute_display_sequence_in_the_product_console.htm&release=264.0.0&type=5)**  
    In the product catalog, you can override or update the display sequence for the attribute and the attribute category in the context of the product.
- **[Define the Layout for an Object Type in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_the_layout_for_an_object_type_in_the_product_console_174143.htm&release=264.0.0&type=5)**  
    An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Objects types are like Salesforce record-types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.
- **[Create a Product Specification in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_specification_in_the_product_console.htm&release=264.0.0&type=5)**  
    You create product specifications from the object types. All fields, attributes, and layouts defined at the object type level are inherited by product specifications. For product specifications, you set values for the attributes and fields defined for the object type.