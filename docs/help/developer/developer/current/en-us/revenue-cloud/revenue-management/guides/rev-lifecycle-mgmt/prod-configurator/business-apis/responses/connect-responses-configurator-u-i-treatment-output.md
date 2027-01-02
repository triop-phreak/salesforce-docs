---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6275cfe01c68d872f24b4c543fa561f5f5f649f16d16a5e3c4f600dd76636d10
title: Configurator UI Treatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-u-i-treatment-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-u-i-treatment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8771f4381725ed4ea50a0ce96161733d418ccc5773e69cb0e4d58d50bc20b623
products:
  - Revenue Cloud
---

# Configurator UI Treatment

Output representation of the details of the UI treatments of a product configurator. The details include the product configuration rule actions to override the disable or hide behavior in the UI for product options, product attributes, and attribute picklist values.

## JSON Example


```nolang
[
  {
    "details": {
      "attributeId": "0tjxx0000000007AAA",
      "prcId": "0dSxx0000000007EAA",
      "stiId": "0QLxx0000004CU0GAM",
      "attributePicklistValueId": "0v6xx0000000005AAA"
    },
    "uiTreatmentScope": "Bundle",
    "uiTreatmentTarget": "Attribute_Picklist_Value",
    "uiTreatmentType": "Hide"
  },
  {
    "details": {
      "stiId": "ref_f0f2da7b_c431_482d_bf4b_599052f3a2e1"
    },
    "uiTreatmentScope": "Product",
    "uiTreatmentTarget": "Component",
    "uiTreatmentType": "Disable"
  }
]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|Map\<String, Object>|Key-value pair that specifies the items to apply the rules on, which includes these details. ID of the sales transaction item, ID of the product-related component, ID of the attribute, or ID of the attribute picklist value.|Small, 62.0|62.0|
|`uiTreatment​Scope`|String|Type of the UI treatment to be performed. Valid values are `Product`—UI treatment is applicable to a certain product only or `Bundle`—UI treatment is applicable to the whole bundle.|Small, 62.0|62.0|
|`uiTreatment​Target`|String|Target of the UI treatment. Valid values are `Component`—Represents a product option or bundle component, `Quantity`—Represents a quantity field, `Attribute`—Represents a certain attribute of the product, or `Attribute_Picklist_Value`—Represents one of the picklist values of a product attribute.|Small, 62.0|62.0|
|`uiTreatment​Type`|String|Type of UI treatment to be performed. Valid values are `Hide`—Hide the associated target or `Disable`—Disable the associated target.|Small, 62.0|62.0|

