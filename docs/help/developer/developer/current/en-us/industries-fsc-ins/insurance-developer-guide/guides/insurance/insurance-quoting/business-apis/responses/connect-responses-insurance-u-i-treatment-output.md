---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5f015d61d093977ba730152d531009ccae0f7ecba9b103b0899ba312184feb8
title: Insurance UI Treatments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-u-i-treatment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-u-i-treatment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595a949b0f9b52a0d0c33e23ec5ef246a37434b325dddf84f4140cef0a21afe9
products:
  - Insurance
---

# Insurance UI Treatments

Output representation for the details of the insurance UI treatments.

## JSON Example

This example shows a sample success response.


```nolang
{
  "uiTreatments": [
    {
      "details": {
        "attributeId": "0tjxx0000000007AAA",
        "stiId": "0QLxx0000004CU0GAM",
        "attributePicklistValueId": "0v6xx0000000005AAA"
      },
      
      "uiTreatmentTarget": "Attribute_Picklist_Value",
      "uiTreatmentType": "Hide"
    },
    {
      "details": {
        "stiId": "ref_f0f2da7b_c431_482d_bf4b_599052f3a2e1"
      },
      
      "uiTreatmentTarget": "Component",
      "uiTreatmentType": "Disable"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|Map\<String, String>|Key-value pair that specifies the items to apply the rules on, which includes these details.<ul><li>ID of the sales transaction item</li><li>ID of the attribute</li><li>ID of the attribute picklist value</li></ul>|Small, 66.0|66.0|
|`uiTreatmentTarget`|String|Target of the UI treatment. Valid values are:<ul><li>`Component`—Represents a product option or bundle component.</li><li>`Quantity`—Represents a quantity field.</li><li>`Attribute`—Represents a certain attribute of the product.</li><li>`Attribute_Picklist_Value`—Represents one of the picklist values of a product attribute.</li></ul>|Small, 66.0|66.0|
|`uiTreatmentType`|String|Type of UI treatment to be performed. Valid values are:<ul><li>`Hide`—Hide the associated target.</li><li>`Disable`—Disable the associated target.</li></ul>|Small, 66.0|66.0|

