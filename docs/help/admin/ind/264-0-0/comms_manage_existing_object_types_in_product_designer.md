---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd36a9abbf046365870871684a6bb08a6ec692e6416d5dfa16688d7e613bee8d
title: Upgrade Existing Object Types for use in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_existing_object_types_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_existing_object_types_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce643cc4c06080be4a9365680601e6ea497a7311310a372d89b819232f60b73b
description: If an existing product created in Vlocity Product Console uses facets other than General Properties, you must manually modify the associated object type layout definition to make the product compatible with Vlocity Product Designer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Existing Object Types for use in Product Designer

If an existing product created in Vlocity Product Console uses facets other than General Properties, you must manually modify the associated object type layout definition to make the product compatible with Vlocity Product Designer.

The Vlocity Product Designer uses only the General Properties facet to manage the presentation of Product2 fields and attributes. You can add multiple sections to this facet to organize the orientation of fields and attributes in a single or two-column layout.

How you make the updates depends on whether a product inherits its attribute and field layout from an associated object type.

There are no tools to convert the object type layout. In Vlocity Product Console, you must create sections in the General Properties facet and move fields and attributes from other facets into them. You cannot use Vlocity Product Designer for this task because it does not show facets other than General Properties.

Moving attributes and fields to another facet does not invalidate or change any attribute overrides. This task changes only the presentation of attributes and fields.

- **[Products with Attribute Assignments Inherited from Object Types Only](https://help.salesforce.com/s/articleView?id=ind.comms_products_with_attribute_assignments_inherited_from_object_types_only.htm&release=264.0.0&type=5)**  
    To manage existing products in Vlocity Product Designer that were created in Vlocity Product Console, you must modify the layout for the associated object type to use one facet, General Properties.
- **[Products with Direct Attribute Assignments](https://help.salesforce.com/s/articleView?id=ind.comms_products_with_direct_attribute_assignments.htm&release=264.0.0&type=5)**  
    Vlocity Product Designer currently doesn’t support associating attributes directly to a product. As a best practice, we recommend associating product attributes through an object type.