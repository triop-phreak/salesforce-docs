---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a231f9d1ce4a7ba7812701dd1ad65b395fdc09fe751a0778d85fb06a74f54da
title: CME Asset Amend Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-cme-asset-amend-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-cme-asset-amend-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 195c4b8185c4f8ecfb21a1aa082b7a49f82f5af1cd055a39c824ca18a18d36f4
products:
  - Industry Solutions
---

# CME Asset Amend Input

Provide amendment request details and optional web store context for initiating a consumer asset amendment.

## JSON Example


```nolang
{
  "amendRequest": {
    "assetIds": ["02ixx0000001AbcAAE"],
    "amendmentStartDate": "2026-09-01",
    "quantityChange": 1,
    "outputRecordType": "Cart"
  },
  "webStoreId": "0ZE0Y0000001234WAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amendRequest`|Object|Revenue ARC amendment request payload, including asset IDs, start date, quantity change, and output record type.|Optional|67.0|
|`webStoreId`|String|Web store ID used when the output record type is `Cart`.|Optional|67.0|

