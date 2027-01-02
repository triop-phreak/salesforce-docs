---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90c70d39dfbb110380166468556fbf0b033c7d9138f294e3285821e1c63cb151
title: Insurance Group Plan UI Treatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-plan-ui-treatment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-plan-ui-treatment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28b68f0525a42066174831ebb2e2e83fcc38807bfd4a6d3473344e2c9aef346c
products:
  - Insurance
---

# Insurance Group Plan UI Treatment

Output representation of a UI treatment returned by the configurator for a plan or coverage.

## JSON Example


```nolang
{"uiTreatments": [
        {
          "details": {
            "attributeId": "0tjxx000000000cAAA",
            "attributeCode": "onmedFees",
            "stiId": "ref_875915aa_61c4_4916_ae58_9fa7e0dec529",
            "attributeName": "Out-Network ICU Fees"
          },
          "uiTreatmentTarget": "attribute",
          "uiTreatmentType": "hide"
        }
      ]}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|Map\<String, String>|UI treatment details in key-value pairs, including keys, such as planId, productId, prcId, attributeCode, and attributeValue.|Small, 68.0|68.0|
|`uiTreatmentTarget`|String|UI treatment target, such as product, attribute, component, quantity, and attribute_picklist_value.|Small, 68.0|68.0|
|`uiTreatmentType`|String|Type of UI actions to be performed on the records, such as hide and disable.|Small, 68.0|68.0|

