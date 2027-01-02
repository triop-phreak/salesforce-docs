---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de95549e25d197d4c67801e5d0c99ab9f729182ebe11ee8c3de05f259b24624a
title: Get Inventory Allocation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-get-inventory-allocation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d7c084d8748b651c7db9347b116d276630713c66afe252b688e981b41792ce8
products:
  - Manufacturing
---

# Get Inventory Allocation Output

Returns the allocation status, quantities, and source locations for all line items associated with a given entity.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errorCode": null,
  "errorMessage": null,
  "errorDetails": [],
  "allocationData": [],
  "meta": {
    "pageNumber": 1,
    "pageSize": 10,
    "hasNext": false
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`allocationData`|[Get Inventory Allocation Line Item Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-line-item-data.md)[]|List of allocation data associated to the sourceId.|Big, 66.0|66.0|
|`errorCode`|String|The code of the error due to which the request failed.|Big, 66.0|66.0|
|`errorDetails`|String[]|List of detailed error information if the operation failed.|Big, 66.0|66.0|
|`errorMessage`|String|The details of the error if the operation failed.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates if the operation was successful (true) or not (false).|Big, 66.0|66.0|
|`meta`|[Pagination Meta](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-pagination-meta.md)[]|Pagination data related to the API response.|Big, 66.0|66.0|

