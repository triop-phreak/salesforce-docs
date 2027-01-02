---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d9648789717868501f62eea8b727bf6b609e0bbdce00943b795fb749a656b7
title: Configurator UI Treatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-u-i-treatment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-u-i-treatment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfb64315209df597a4b4239e74f7cb39a7cc0d0aa98ea72d92c7477bd4080e1e
products:
  - Industry Solutions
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
|`details`|Map\<String, Object>|Key-value pair that specifies the items to apply the rules on, which includes these details.<br/> <ul><li>ID of the sales transaction item</li><li>ID of the product-related component</li><li>ID of the attribute</li><li>ID of the attribute picklist value</li></ul>|Small, 62.0|62.0|
|`uiTreatment​Scope`|String|Type of the UI treatment to be performed. Valid values are:<br/> <ul><li>`Product`—UI treatment is applicable to a certain product only.</li><li>`Bundle`—UI treatment is applicable to the whole bundle.</li></ul>|Small, 62.0|62.0|
|`uiTreatment​Target`|String|Target of the UI treatment. Valid values are:<br/> <ul><li>`Component`—Represents a product option or bundle component.</li><li>`Quantity`—Represents a quantity field.</li><li>`Attribute`—Represents a certain attribute of the product.</li><li>`Attribute_Picklist_Value`—Represents one of the picklist values of a product attribute.</li></ul>|Small, 62.0|62.0|
|`uiTreatment​Type`|String|Type of UI treatment to be performed. Valid values are:<br/> <ul><li>`Hide`—Hide the associated target.</li><li>`Disable`—Disable the associated target.</li></ul>|Small, 62.0|62.0|

