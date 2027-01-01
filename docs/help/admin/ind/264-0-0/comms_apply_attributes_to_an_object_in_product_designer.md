---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e80ae6df35cce3205ab3f0bbe811baea283fe4e96a6a1897fdce86b781911c4b
title: Apply Attributes to an Object in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_attributes_to_an_object_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_attributes_to_an_object_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4efb9484922ccdd86e6c9c79a52662739cfd87674e7e06cd7d8f698460912b2c
description: When you create an attribute, you can specify the objects to which the attribute applies. Use this procedure if you created an object after you defined an attribute or if you didn't assign objects when you created the attribute.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Apply Attributes to an Object in Product Designer

When you create an attribute, you can specify the objects to which the attribute applies. Use this procedure if you created an object after you defined an attribute or if you didn't assign objects when you created the attribute.

Before You Begin

- [Create attributes](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.")

1. From the Vlocity Product Designer app, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Vlocity Attributes**.
2. Click the name of an attribute.
    
    The page for that attribute opens.
    
    ![Vlocity attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_attributes_assign_objects_upc.png)
3. In the Applicable Objects section, select the objects to which the attribute applies.
4. Click **Save**.
5. When you add an attribute to an existing object type that is associated with products, run the EPCProductAttribJSONBatchJob job.
    
    See [Run the EPCProductAttribJSONBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_epc_product_attribute_json.htm&language=en_US).
6. If an associated product has at least one attribute with an override, run the EPCFixCompiledAttributeOverrideBatchJob.
    
    See [Run the EPCFixCompiledAttributeOverrideBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_epc_fix_compiled_attribute_override.htm&language=en_US).

[Create Product Specifications in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5 "A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.")