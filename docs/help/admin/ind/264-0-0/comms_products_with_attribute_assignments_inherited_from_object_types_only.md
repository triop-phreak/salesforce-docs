---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f81a4e122c7d2a1a2f8bf2157e73d75842740a00ca70c99892ba3651b102928
title: Products with Attribute Assignments Inherited from Object Types Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_products_with_attribute_assignments_inherited_from_object_types_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_products_with_attribute_assignments_inherited_from_object_types_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7446f43b93447bb54217f1f91e2b90ac850ba0417ba4a58de4ea5416bc0b57e
description: To manage existing products in Vlocity Product Designer that were created in Vlocity Product Console, you must modify the layout for the associated object type to use one facet, General Properties.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Products with Attribute Assignments Inherited from Object Types Only

To manage existing products in Vlocity Product Designer that were created in Vlocity Product Console, you must modify the layout for the associated object type to use one facet, General Properties.

In this use, attributes are not assigned directly to the product but are assigned to an object type that is associated with a product.

The Vlocity Product Designer shows only the fields and attributes that are configured in the General Properties facet. All other facets are redesigned using web components in the Vlocity Product Designer. These other facets can be left for backward compatibility with Vlocity Product Console. To display fields and attributes in the other facets, you must create corresponding new sections in the General Properties facet.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Smart Devices Object Type

Monique's team wants to use Vlocity Product Designer to manage their products. The Smart Devices object type has an Attribute Properties facet with the Design Time Attributes and Run Time Attributes sections. Monique must recreate these two sections in the General Properties facet.

To update layout for an object type:

1. In the App Launcher, type product console in the quick find box, and open the Vlocity Product Console.
2. Open an object type.
    1. In the Vlocity Product Console, in the Metadata section, click the search icon next to Object.
    2. In the Search Object page, search for Product2.
    3. Click the pen icon next to the Product2 Object.
    4. In the left menu, click **Object Types**.
    5. Click an object type. For example, Monique opens the Smart Devices object type.
3. In the object editor, click the **Layout Management** facet.
4. Review the object's facets other than the General Properties facet.
    
    For example, the Smart Devices object has an Attribute Properties facet with the Design Time Attributes and Run Time Attributes sections. Monique must recreate these sections in the General Properties facet.
    
    ![An example of an Attribute Properties facet that needs to be recreated in the General Properties facet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_convert_layout_designer_before.png)
5. In the General Properties facet, create a section for each section that is not in the General Properties facet.
    1. Click **Add Section**.
    2. From the **Section** list, select a name for the section. For example, Monique selects the Design Time Attributes section.
    3. In the **Sequence** field, enter a numeric value for the order in which the section appears in the facet.
    4. From the **View Type** picklist, select **Field Layout** to add desired fields and attributes.
    5. Click **Save**.
6. In the new section in the General Properties facet, add the attributes that are in the original section. For example, in the new Design Time Attributes section, Monique adds the Brand, Size, Capacity, and Mobile OS attributes.
    1. In a recreated section, click **Add Section Element**.
    2. From the **Field** picklist, select the field name.
    3. In the **Display Label** field, enter the label for the field as you want it to appear in the UI.
    4. In the **Sequence** field, enter a numeric value for the order in which the field appears in the section.
    5. Click **Save**.
7. After you confirm that the new sections and attributes appear in the Vlocity Product Designer, you can remove the facets with the sections that you recreated.