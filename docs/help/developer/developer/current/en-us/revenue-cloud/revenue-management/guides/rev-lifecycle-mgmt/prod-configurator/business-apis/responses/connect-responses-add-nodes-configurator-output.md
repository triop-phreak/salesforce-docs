---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c981af17928842104c9f4b2772b82cfd722c2564108653fc65161ab1f3701247
title: Configurator Add Nodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-add-nodes-configurator-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-add-nodes-configurator-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddca1dddf3a015f8f2a2bab9ae624526f0de520aaf9b7e46649a3246506a150c
products:
  - Revenue Cloud
---

# Configurator Add Nodes

Output representation of the configuration request details to add nodes.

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

