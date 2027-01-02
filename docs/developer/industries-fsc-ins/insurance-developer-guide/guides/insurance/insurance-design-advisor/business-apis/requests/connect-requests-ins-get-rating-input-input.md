---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f82b900c0876dda8faf4d00fc2c46efe494e1482cd99d4f2b2d0e741ca84588
title: Insurance Get Rating Input Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-get-rating-input-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-get-rating-input-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c36e420a93ff4360e0a9bee8dd7a689261f28fa0c82673ff3c3b92fdc6672772
products:
  - Insurance
---

# Insurance Get Rating Input Input

Input representation that specifies the product for which to generate a sample rating input payload.

## JSON Example


```nolang
{
  "productId": "01txx0000006iPnAAI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productId`|String|ID of the product for which you want to generate a sample rating API request. Must be a valid 15- or 18-character Salesforce ID.|Required|68.0|

