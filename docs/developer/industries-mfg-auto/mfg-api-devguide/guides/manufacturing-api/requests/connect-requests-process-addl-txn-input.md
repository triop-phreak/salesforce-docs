---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87c535e8fc5bbdb60e43582705a6571afc054215bfc878339fbc7767f030968c
title: Process Addl Txn Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-process-addl-txn-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-process-addl-txn-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97fea621773b7371a48aa10606a6c951f559416b9279c2d86fe30f0ba2054f06
products:
  - Manufacturing
---

# Process Addl Txn Input

Input for processing additional product item transactions.

## JSON Example


```nolang
{
  "productItemIds": [
    "sample-product-item-id-1",
    "sample-product-item-id-2"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productItemIds`|String[]|List of product item IDs for which additional transactions need to be processed.|Required|67.0|

