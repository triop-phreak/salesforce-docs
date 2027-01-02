---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 794aad04f2b01b130d95cfcb30cf4a14efcf0f11e28c849a4cc2892864677fc7
title: Sales Agreement Default Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sales-agreement-default-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-default-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d5f07fa148993aaee54c813a15b0e829c01fdb817243c14f103c7768551dc88
products:
  - Manufacturing
---

# Sales Agreement Default Fields Input

Input representation of default values for the sales agreement fields.

## JSON example with decimal quantity


```nolang
{
  "salesAgreementDefaultValues": {
    "salesAgreement": {
      "StartDate": "2020-01-01",
      "ScheduleFrequency": "Monthly",
      "ScheduleCount": "10"
    },
    "salesAgreementProduct": {
      "PricebookEntry": "01uxx00000091jOAAQ",
      "Name": "test-sap1",
      "InitialPlannedQtyValue": "1.5",
      "IsQuantityInDecimals": "true"
    }
  }
}
```

## JSON example without decimal quantity


```nolang
{
  "salesAgreementDefaultValues": {
    "salesAgreement": {
      "StartDate": "2020-01-01",
      "ScheduleFrequency": "Monthly",
      "ScheduleCount": "10"
    },
    "salesAgreementProduct": {
      "PricebookEntry": "01uxx00000091jOAAQ",
      "Name": "test-sap1",
      "InitialPlannedQuantity": "1"
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`salesAgreement`|Map\<String, String>|Default field values of the sales agreement entity that aren’t defined in the mapping definition.|Optional|51.0|
|`salesAgreement​​Product​`|Map\<String, String>|Default field values of the sales agreement product entity that aren’t defined in the mapping definition.|Optional|51.0|

If `isQuantityInDecimals` is not specified or set to false, existing integer-based mappings will continue to work as before.

