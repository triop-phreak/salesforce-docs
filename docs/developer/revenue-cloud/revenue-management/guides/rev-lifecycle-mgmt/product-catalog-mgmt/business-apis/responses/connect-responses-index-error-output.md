---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 779ca018c67d81482157783b0fd83b54f08038f94c364fdc01b7c9c2f0bc8f1c
title: Index Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65a61202831a922b39a917a584c7cc70955e960a2128e1b4abffe25198eacd4b
products:
  - Revenue Cloud
---

# Index Error

Output representation of the error details related to an index.

## JSON Example


```nolang
  "indexErrorDetails": {
    "errorFileId": "069xx0000004C92AAE",
    "indexCreatedDate": "2024-10-03T05:24:18.000Z",
    "indexErrorsCount": 1,
    "indexLastUpdatedDate": "2024-10-03T05:27:00.000Z",
    "itemLevelErrorsCount": 1
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​FileId`|String|ID of the exported error file that contains the index errors.|Small, 63.0|63.0|
|`indexCreated​Date`|String|Date on which the index was created.|Small, 63.0|63.0|
|`index​ErrorsCount`|Integer|Number of index-level errors.|Small, 63.0|63.0|
|`indexLast​UpdatedDate`|String|Date on which the index was last updated.|Small, 63.0|63.0|
|`itemLevel​ErrorsCount`|Integer|Number of item-level errors.|Small, 63.0|63.0|

