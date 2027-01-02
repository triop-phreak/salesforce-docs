---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbeac1dfc8abc2d1d827e81823f280bd241b4fefc88dba2007c7cb8fe936710d
title: Insurance Quote Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-quote-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2e95088fba875cd623c84be98ae6e9080ab7e8dbd5b3ff4d68eb5e065930467
products:
  - Insurance
---

# Insurance Quote Item Input

Input representation of the details to extend the quote created from a contract.

## JSON Example


```nolang
{
  "entity": "Quote",
  "productPath": "Root",
  "fields": {
    "data": [
      {
        "key": "StandardAmount",
        "value": "80"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entity`|String|API name of the entity that receives the additional field values, such as Quote.|Optional|68.0|
|`fields`|[Apex String](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.md)[]|List of key-value pairs that represent the fields and their values for the entity.|Optional|68.0|
|`productPath`|String|Product path that identifies where in the quote structure the additional fields apply.|Optional|68.0|

