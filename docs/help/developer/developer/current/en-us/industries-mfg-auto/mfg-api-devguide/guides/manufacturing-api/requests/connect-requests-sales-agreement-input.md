---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 779052a25218c953c2920d49f8748e950ec57bcac1f352d4d63708c4a4fbf6ad
title: Sales Agreement Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sales-agreement-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2604f839a4fed2f2aaa587f37908486c27528843f3af8670114907b7255fe0e4
products:
  - Manufacturing
---

# Sales Agreement Input

Input representation to convert a source object to a sales agreement.

## JSON Example


```nolang

{
  "sourceObjectId": "0kFT1000000000RMAQ",
  "salesAgreementDefaultValues": {
      "salesAgreement": {
          "StartDate": "2020-01-01",
          "ScheduleFrequency": "Monthly",
          "ScheduleCount": "10"
      },
      "salesAgreementProduct": {
          "PricebookEntry": "01uxx00000091jOAAQ",
          "Name": "test-sap1",
          "InitialPlannedQuantity":"1"
      }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`salesAgreement​​​DefaultValues`|[Sales Agreement Default​​ Fields Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-default-fields-input.md)[]|Default field values for the SalesAgreement and SalesAgreementProduct entities that aren’t defined in the mapping definition.<br/>Note: You can remove a mapping field from the definition by providing the output field value as blank for SalesAgreement or SalesAgreementProduct.|Optional|51.0|
|`sourceObjectId`|String|ID of the source object containing the mapping definition used to create the sales agreement record.|Required|51.0|

