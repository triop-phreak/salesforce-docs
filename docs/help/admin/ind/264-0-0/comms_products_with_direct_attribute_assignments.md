---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74bac4e2da79afe63ff45599ebb7ce8b9c5fd32a47a6e625d5e6d02e9372485a
title: Products with Direct Attribute Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_products_with_direct_attribute_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_products_with_direct_attribute_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 879e89f1635f8a4f5e1669ac6bf8422ae190b2fee0df160c0f125f5c12f72ac6
description: Vlocity Product Designer currently doesn’t support associating attributes directly to a product. As a best practice, we recommend associating product attributes through an object type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Products with Direct Attribute Assignments

Vlocity Product Designer currently doesn’t support associating attributes directly to a product. As a best practice, we recommend associating product attributes through an object type.

In Vlocity Product Console, products can have attributes that are not inherited from object types. Attributes can be assigned directly to a product, whether or not the product is associated with an object type. Vlocity Product Designer does not allow attributes assigned directly to products, so attributes must be assigned to an object type that is associated with a product.

To create a new object type for a product with attribute assignments:

1. Create a new object type for the product specification or offering.
    
    See [Create Object Types in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&release=264.0.0&type=5 "An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.").
2. If the product created in Vlocity Product Console has attributes assigned directly to the product, assign these attributes to the new object type.
3. Recreate the product's layout in the new object type.
    1. In the Vlocity Product Designer, create a section for each section that is not in the General Properties facet for the product.
    2. In the new section in the General Properties facet, add the attributes that were assigned directly to the product.
4. In Vlocity Product Console, note and delete overrides in promotions for the attributes assigned directly to the product.
5. Note and delete attribute overrides in products that are not associated with an object type.
6. In the **Object Type** field for the product, select the new object type to associate the product with.
    
    ![Example of the the ​Object Type​​ field with the DSL Service Product selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc__obj__convert_prod_select_obj.png)
7. After moving the attributes to an object type, edit the product, and delete the facets, sections, or elements that you created and directly associated with the product.
    
    ![Highlight of the Delete icon for a facet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_convert_delete_facet.png)
8. Unassign the attributes and fields that are directly assigned to the product.
    
    ![Attributes and fields selected with the Unassign button higlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_convert_unassign_attr.png)
9. In Vlocity CMT Administration, run EPCProductAttribJSONBatchJob.
    
    See [Run the EPCProductAttribJSONBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_epcproductattribjsonbatchjob.htm&type=5&language=en_US).
10. In the promotion, add the override for the newer attribute (which is assigned to the new object type).