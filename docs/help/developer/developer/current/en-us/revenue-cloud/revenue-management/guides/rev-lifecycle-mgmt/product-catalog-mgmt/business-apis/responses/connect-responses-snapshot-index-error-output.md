---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c5f28bb6c367af0d94bab64bd8e455b17178606d7873a76b06321d18debefcd
title: Snapshot Index Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-index-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0716b8161c934ade3a1e593e8c219188e49f526658cd68defcef374d46871d5
products:
  - Revenue Cloud
---

# Snapshot Index Error

Output representation of the error details related to a snapshot index.

## JSON Example


```nolang
{
  "errors": [],
  "indexErrorDetails": {
    "errorFileId": "069xx0000004C92AAE",
    "indexCreatedDate": "2024-10-03T05:24:18.000Z",
    "indexErrorsCount": 1,
    "indexLastUpdatedDate": "2024-10-03T05:27:00.000Z",
    "itemLevelErrorsCount": 1
  },
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`indexError​Details`|[Index Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-error-output.md)[]|Count and details of errors that occurred during indexing.|Small, 63.0|63.0|
|`status​Code`|String|Code that indicates the status of the API request.|Small, 63.0|63.0|

