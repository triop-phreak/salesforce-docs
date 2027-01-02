---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d957e1e37c3bc318199a470919bd8973df27d012794d1f8ce9a69187deb526d0
title: Process Additional Transaction (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-process-additional-transaction.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-process-additional-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fad0add6846a9b176e4071c3f8b2d2c9a27a5f20372b42f86561460d2a548bf
products:
  - Manufacturing
---

# Process Additional Transaction (POST)

Processes additional transactions for product items in manual synchronization scenarios.

## Resource


```nolang
/connect/inventory/process-additional-transaction
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v67.0/connect/inventory/process-additional-transaction
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "productItemIds": [
    "sample-product-item-id-1",
    "sample-product-item-id-2"
  ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productItemIds`|String[]|List of product item IDs for which additional transactions need to be processed.|Required|67.0|

## Response Body for POST

[Process Addl Txn Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-process-addl-txn-output.md)

