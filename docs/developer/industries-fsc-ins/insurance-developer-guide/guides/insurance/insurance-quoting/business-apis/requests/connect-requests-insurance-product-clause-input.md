---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a32a6419bcd652d87141d636a5c9edb7483647221b756d9541bd5ab884c8b43
title: Insurance Product Clause Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-product-clause-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-product-clause-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b62169b215411f0642fe0e8c3b15b7d7769c1e5531671a851668f084ac32fc3
products:
  - Insurance
---

# Insurance Product Clause Input

Input representation for a single insurance product clause.

## JSON Example


```nolang
{
    "effectiveDate": "2025-10-27T12:00:00.000Z",
    "expirationDate": "2026-10-27T12:00:00.000Z",
    "insuranceProductClauseId": "a4Lxx000000Cde1EAC"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date from which the product clause is valid.|Optional|65.0|
|`expirationDate`|String|Date from which the product clause is no longer valid.|Optional|65.0|
|`insurance​Product​ClauseId`|String|ID of the insurance product clause.|Optional|65.0|

