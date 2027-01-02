---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8130a0631d611b6b26a9ae40f9fd1c43f3a03058d7d31183b718d3fcb16982d
title: Configurator Update Nodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-update-nodes-configurator-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-update-nodes-configurator-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3803629f96fde257d5b6faa53e29767cbb0f25f6beb9e7e9598e9950cf22f252
products:
  - Revenue Cloud
---

# Configurator Update Nodes

Output representation of the configuration request details to update nodes.

## JSON Example


```nolang
{
  "configuratorMessages": {},
  "configuratorUITreatments": [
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
  ],
  "errors": [],
  "productQualifications": {
    "01tDU000000EOTCYA4": {
      "isQualified": true
    }
  },
  "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`configurator​Messages`|Map\<String, [Configurator Message](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-message-output.md)>|Map of the product IDs to the list of configurator messages. Configurator messages are results from any validations, Business Rules Engines (BRE) calls, or Salesforce Pricing calls.|Small, 60.0|60.0|
|`configurator​UITreatments`|[Configurator UI Treatment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-u-i-treatment-output.md)[]|Details of the UI treatments that specify the product configuration rule actions to override the disable or hide behavior in the UI for product options, product attributes, and attribute picklist values.|Small, 62.0|62.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors, which contains an error code and a message.|Small, 60.0|60.0|
|`product​Qualifications`|Map\<String, [Configurator Qualification Context](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-qualification-context-output.md)>|Map of the product IDs to the qualification rule execution results.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the call was successful (`true`) not (`false`).|Small, 60.0|60.0|

