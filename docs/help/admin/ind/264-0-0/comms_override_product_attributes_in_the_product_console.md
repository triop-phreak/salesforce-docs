---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 239d90de0e967b64716f9efc2223c2f9a0222a1978908181dcf791e3129f6523
title: Override Product Attributes in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_override_product_attributes_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_override_product_attributes_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0103b9b581aa90980dd045fee5e6696148f3b0f42ab103f7fe91cb7d1c1b0e6
description: With EPC, you create attributes one time and assign them to an object type, which products inherit. Within a bundle, you can override attributes for a product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override Product Attributes in the Product Console

With EPC, you create attributes one time and assign them to an object type, which products inherit. Within a bundle, you can override attributes for a product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This procedure is for the Vlocity Product Console. For the Vlocity Product Designer procedure, see [Override Product Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_override_product_attributes_in_product_designer.htm&release=264.0.0&type=5 "After you add a product as a child to a product bundle, you can override the existing attributes of the child product.").

For example, Google and Apple smartwatches could both have the object type SmartWatch, each with a different set of attributes. Having this structure in place helps the CSR support customers by giving them the correct product details and place consistent orders.

Although you can’t delete any inherited attributes or fields, you can override them at the product level, such as overriding the color picklist inherited from the SmartWatch object type to include colors that are specific to the Series 3 Apple Watch. You can also add additional attributes directly at the product level.

If you see empty or duplicate attributes, see [Fix Duplicate and Empty Attributes in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_t_fix_duplicate_and_empty_attributes_in_epc_173094.htm&release=264.0.0&type=5 "You can see empty attributes if you create an attribute for the Product2 object type and delete it. This deletion can create an empty attribute assignment under a child object type of Product2. Duplicate attributes can occasionally occur. You can run the following scripts to resolve these issues.").

If you don’t see an attribute to override and the attribute is available on the product, run these jobs:

- EPCProductAttribJSONBatchJob
- EPCFixCompiledAttributeOverrideBatchJob

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Multi-Picklist Attribute Overrides behave differently in Product Console and Product Designer. Overrides set in Product Designer do not appear in Product Console, and vice versa. To ensure consistency, use Product Designer instead of Product Console when working with Multi-Picklist Attribute Overrides.

To override the attributes of a product in a bundle:

1. In the product structure window, expand the product bundle by clicking the toggle arrow.
2. Click in the white space of the line for a product child item. Do NOT click the product name link because that navigates you to the product record.
    
    The product child item window appears on the right.
3. Click the Product Attributes tab.
    
    The existing product attribute settings that were set when the product child item are added to the main product bundle.
4. For any of the product attributes, click **Create Override**. The override options appear.
    
    ![Create override](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/override.png)
5. Click **Details**.
    
    The appropriate field or dialog appears. This detail can be, for example, an Attribute Metadata dialog, a drop list, or a number-picker.
6. Select the values for the product attributes.
7. Click **Save**.
8. If you decide not to override the attribute, click **Delete**.