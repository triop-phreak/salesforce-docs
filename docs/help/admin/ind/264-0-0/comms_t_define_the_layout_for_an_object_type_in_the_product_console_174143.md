---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 652ec304f30e6bca324ced8d11e09326802f78a0cac0af5fe538c8a2232f69b4
title: Define the Layout for an Object Type in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_define_the_layout_for_an_object_type_in_the_product_console_174143.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_define_the_layout_for_an_object_type_in_the_product_console_174143.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cdee08d471a31f53e6ed2fb7f75713942a72820a3afd71979418a8fc300bb5c
description: An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Objects types are like Salesforce record-types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define the Layout for an Object Type in the Product Console

An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Objects types are like Salesforce record-types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.

Object types support hierarchy inheritance, which allows you to create such objects as a mobile device with attributes such as brand, capacity, and color that are common among many mobile devices. From the object type, you can create a child object type, such as an iPhone, and assign iPhone-specific attributes, such as color. Any product linked to the iPhone object type will automatically inherit the iPhone attributes from the mobile device parent object type as well as any iPhone-specific attributes of the iPhone child object type.

![A diagram of a sample object type hierarchy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_objecttypehierarchy.png)

Industries CME's object types are designed as an "Is A" inheritance architecture, meaning you can create relationships between abstractions, where on object type is a subtype of another object type. The first level of abstraction is known as an object type, and the subsequent levels are known as subtypes. When you apply this relationship to a product, you create a relationship consisting of a product instance.

When defining object types and their inheritance:

- Salesforce recommends that you create a base, or prime, product during the initial setup. This is your product catalog's base object from which all the other objects descend. The base object should include the fields that are related to the base object and that apply to all products created from the base object.
    
    You should also include fields that are configured at design time rather than runtime. For example, the **displayUrl** field is useful to add because you can define it at design time in the Product Catalog Console.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Attributes are stored in a product's JSON blob and can affect the performance of runtime searches. Fields are not stored in a JSON blob. See .
- You can then create child object types for all the product classes and products in your catalog. They inherit the layout of the base product with all the associated fields and attributes.
- You create the layout for the Base Product manually. Layouts help you organize attributes, fields, and custom elements into facets and sections. Facets are pages with corresponding links that appear in the left navigation menu. Layout elements, such as fields or custom URI-based elements, are grouped into sections.
- An object subtype inherits the layout via deep copy, but any subsequent changes to the object super type’s layout is not replicated down the hierarchy after initial creation. You can add or delete fields for each object type without altering the layout with the addition of any fields on the parent object type.
- Inherited attributes and fields cannot be deleted, and instead must be unassigned from the object supertype. Attributes are specific to products and classes of products and cannot be removed.
- New attributes and fields assigned to an object type are inherited dynamically by its subtypes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You must add attributes or fields to the layout. Otherwise, they are not displayed when you create new products from the object type.

When creating object types in the Product Console, follow this general process:

- Create the base product object-type.
- Assign attributes and field.
- Define a layout, which consists of creating a new facet and adding sections.

You can then create object subtypes instantiated on the base product object-type.

1. In the left-hand-side menu, click **Layout Management**.
2. If needed, add a facet to the object type.
    
    1. Click **Add Facet**.
    2. From the **Facet** picklist, select a desired facet.
    3. In the **Sequence** field enter a numeric value for the order in which the facet appears on the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    In the Vlocity Product Designer, only the General Properties facet is displayed and editable. See [Upgrade Existing Object Types for use in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_manage_existing_object_types_in_product_designer.htm&release=264.0.0&type=5 "If an existing product created in Vlocity Product Console uses facets other than General Properties, you must manually modify the associated object type layout definition to make the product compatible with Vlocity Product Designer.").
3. If needed, add a section.
    1. In a facet, click **Add Section**.
    2. From the **Section** picklist, select a name for the section.
    3. In the **Sequence** field enter a numeric value for the order in which the section appears in the facet.
    4. From the **View Type** picklist, select **Filed Layout** or **Custom View**. Field layout allows you to add desired fields and attributes. Custom view is a predefined view that you can use. For custom view, you must specify a value for the **View URI** field. For more information on which URI values to use for custom view, refer to [Custom View URIs](https://help.salesforce.com/s/articleView?id=ind.comms_custom_view_uris_for_object_types.htm&release=264.0.0&type=5 "When defining a layout for an object type in the Product Console, you can use predefined custom URIs to create custom views. Within the facets, each section type has an associated URI name.").
    5. Save your work.
4. Add a field.
    1. In a section, click **Add Section Element**.
    2. From the **Field** picklist, select the field name.
    3. In the **Display Label** field, enter the label for the field as you want it to appear in the UI.
    4. In the **Sequence** field, enter a numeric value for the order in which the field appears in the section.
    5. Click **Save**.

- **[Assign Attributes and Fields for an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_assign_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5)**  
    You can create attributes to define the characteristics of products. Each attribute is associated with an attribute category. The association of an attribute to an Object type or product is called Attribute Assignment. You assign attributes to a product Object type and these attributes are later inherited by the child object types when you add them.
- **[Custom View URIs for Object Types](https://help.salesforce.com/s/articleView?id=ind.comms_custom_view_uris_for_object_types.htm&release=264.0.0&type=5)**  
    When defining a layout for an object type in the Product Console, you can use predefined custom URIs to create custom views. Within the facets, each section type has an associated URI name.