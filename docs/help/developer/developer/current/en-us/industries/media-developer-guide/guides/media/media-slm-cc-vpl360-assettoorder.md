---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb18367746c1a19094e96715fedd062470e633c496b4a94d325b77f5e6e5ddee
title: VPL360_AssetToOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-assettoorder.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assettoorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df7fcbecc994c7c597e9da68ec99681b79e99c888c28cc390385d041e768100
products:
  - Media
---

# VPL360_AssetToOrder

This Integration Procedure converts an asset to an order or an asset to a basket.

## Sample Input


```nolang
{
    "accountId": "0014W00002BVik7QAD",
    "assetId": "02i4W00000EQbmDQAT",
    "requestDate": "2021-01-01"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|assetId|Required|
|requestDate|Required|

## Sample Output


```nolang
{
    "messages": [],
    "displaySequence": -1,
    "cartId": "8014W000001Zl35QAC"
}

```

## Called By

-   Flows:


    -   Self care: Subscription Page

    -   Self care: Asset Cancellation


## Calls

-   Remote Action: AssetToOrder


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: assetToOrder


