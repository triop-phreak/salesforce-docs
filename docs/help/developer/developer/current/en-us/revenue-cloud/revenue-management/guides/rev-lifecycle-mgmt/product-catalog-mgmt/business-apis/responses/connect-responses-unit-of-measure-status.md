---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5fad221d40cadb1829288f319f7b9dd10bfd1e7eb09cf131a922f32f0d02b9a
title: Unit of Measure Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-unit-of-measure-status.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81c4bcca72983ca86d2aedfc51ae27b59f61750fbf00c1036d01f3829cc593d0
products:
  - Revenue Cloud
---

# Unit of Measure Status

Output representation of the status of the Unit of Measure API request.

## JSON Example


```nolang
  "status": {
    "errors": [],
    "httpStatusCode": "200",
    "message": " Successfully fetched UnitOfMeasure Info. "
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Unit Of Measure Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.md)[]|Errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`httpStatus​Code`|String|HTTP status code of the API request.|Small, 63.0|63.0|
|`message`|String|Localized response message.|Small, 63.0|63.0|

