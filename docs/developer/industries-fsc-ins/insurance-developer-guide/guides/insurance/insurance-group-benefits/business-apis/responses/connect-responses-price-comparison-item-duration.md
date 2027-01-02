---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f39e00e79088e25c9aa6e707a858031375be84a2cacc06be5a0ba68a385720c9
title: Price Comparison Duration Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-item-duration.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-item-duration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e6628f4194cb745a10245bef1d59c7c92a5b7ae4f1bae27b86472df079c970
products:
  - Insurance
---

# Price Comparison Duration Details

Output representation of the details of a rating period that the comparison amounts apply to. Match the `key` value with the `durationKey` value of a comparison item to find the period that the item's amounts cover.

## JSON Example


```nolang
{
  "effectiveFrom": "2026-01-01",
  "effectiveTo": "2026-12-31",
  "key": "dur1"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`effectiveFrom`|String|Date when the rating period starts, in `YYYY-MM-DD` format.|Small, 68.0|68.0|
|`effectiveTo`|String|Date when the rating period ends, in `YYYY-MM-DD` format.|Small, 68.0|68.0|
|`key`|String|Unique key of the rating period. Comparison items refer to this key through their `durationKey` property.|Small, 68.0|68.0|

