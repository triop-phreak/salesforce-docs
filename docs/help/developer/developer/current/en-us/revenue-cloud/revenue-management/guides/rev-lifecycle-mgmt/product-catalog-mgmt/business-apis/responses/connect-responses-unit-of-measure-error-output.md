---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00442bd4f0329c14e2419ac1b03b51bea17308dcb4d2a4410c79d19db6436dde
title: Unit of Measure Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-unit-of-measure-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22dc87873905ac34cce5df94862c685a2949882e34f487afb47432fe8e8af446
products:
  - Revenue Cloud
---

# Unit of Measure Error

Output representation of the details of errors encountered during the processing of the Unit of Measure API request.

## JSON Example


```nolang
  "errorCodeToErrorMap": {
    "UNIT_OF_MEASURE_INFO_INVALID_UOM_IDS": {
      "errorCode": "UOM_INFO_API_003",
      "messageDetail": "Invalid uomId is passed. Please specify a valid uomId.",
      "messageTitle": "Invalid uomId is passed.",
      "recordIds": [
        "sample"
      ],
      "source": "Unit_Of_Measure_Info_Api"
    }
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Localized error code.|Small, 63.0|63.0|
|`messageDetail`|String|Localized details of the error message.|Small, 63.0|63.0|
|`messageTitle`|String|Localized title of the error message.|Small, 63.0|63.0|
|`recordIds`|String[]|List of erroneous record IDs.|Small, 63.0|63.0|
|`source`|String|Localized source of the error.|Small, 63.0|63.0|

