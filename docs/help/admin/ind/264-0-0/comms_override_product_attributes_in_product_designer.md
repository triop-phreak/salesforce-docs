---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd2ce257c5e9192370ee67b4ebdecf9add14396a59732e832042781e83890e4
title: Override Product Attributes in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_override_product_attributes_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_override_product_attributes_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d932da361bb1d48a67e1812c0bf2e37eb3d0d1d93f900ac968d8fbdf3b576c2
description: After you add a product as a child to a product bundle, you can override the existing attributes of the child product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override Product Attributes in Product Designer

After you add a product as a child to a product bundle, you can override the existing attributes of the child product.

If you see empty or duplicate attributes, see [Fix Duplicate and Empty Attributes in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_t_fix_duplicate_and_empty_attributes_in_epc_173094.htm&release=264.0.0&type=5 "You can see empty attributes if you create an attribute for the Product2 object type and delete it. This deletion can create an empty attribute assignment under a child object type of Product2. Duplicate attributes can occasionally occur. You can run the following scripts to resolve these issues.").

If you don’t see an attribute to override and the attribute is available on the product, run these jobs: [Run the EPCProductAttribJSONBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_epcproductattribjsonbatchjob.htm&type=5&language=en_US) and [Run the EPCFixCompiledAttributeOverrideBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_epcfixcompiledattributeoverridebatchjob.htm&type=5&language=en_US).

1. In the Vlocity Product Designer app, open a product or offering.
2. In the Structure tab of a product or offering, click a box.
    
    ![Structure tab of a product or offering with a child product highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_product_structure_upc.png)
3. In the Edit Relationship panel, expand the Attributes sections.
4. For an attribute, click Create Override![Create Override](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_override_icon.png).
    
    A success message indicates that the override was created.
5. Click the Edit icon for the overridden attribute.
    
    The Edit Attribute panel appears.
    
    ![The Edit Attribute panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_override_product_attribute_upc.png)
6. Change values for any of the following:
    
    - Primary information
    - Data information
    - Overridable behavior
    - Non-overridable behavior
7. In the Edit Attribute panel, click Done.
8. To remove an override, click the trash icon in the Actions column for the attribute.
9. In the Edit Relationship panel, click Done.