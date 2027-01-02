---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5815de5a47785d2e2473a0987f611470d204eb84a6d5cb84a31f097e0278e137
title: Initiate Asset Amend (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-consumer-initiate-amend.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-consumer-initiate-amend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e56b337e5f0fc63867fb1ee111617fe146ada4e1193cc35c8d71b193974eb420
products:
  - Industry Solutions
---

# Initiate Asset Amend (POST)

Initiate a consumer asset amendment request and return the resulting order or cart context from Revenue ARC.

## Resource


```nolang
/connect/consumer/initiate-amend
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/consumer/initiate-amend
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amendRequest`|Object|Revenue ARC amendment request payload, including asset IDs, start date, quantity change, and output record type.|Optional|67.0|
|`webStoreId`|String|Web store ID used when the output record type is `Cart`.|Optional|67.0|

## Response Body for POST

[Asset Amend Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-cme-asset-amend-output.md)

