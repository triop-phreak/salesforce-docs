---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6f24fffa9741eccb686ad988a308faf6dc111c1c258aaa6a3c81aeb3de7c09c
title: VPL360_AssetToOrderForRelatedAssets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-assettoorderforrelatedassets.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assettoorderforrelatedassets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e10c3c20c735ec44e12e26aaf000778f475750aeab90125f3121b1699ea2c37
products:
  - Media
---

# VPL360_AssetToOrderForRelatedAssets

This Integration Procedure converts an asset to an order for all related assets of an account.

## Sample Input


```nolang
{
    "accountId": "0014W00002BvqD1",
    "assetId": "02i4W000005CDNEQA4,02i4W000005CDNFQA4",
    "requestDate": "2021-10-17"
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
  "AssetToOrder": {
    "messages": [],
    "displaySequence": -1,
    "cartId": "8014W000000lIZmQAM"
  },
  "AssetToOrderForRelatedAssetsResponse": {
    "SubmitFDOrderResponse": "Order queued successfully."
  }
}

```

## Called By

-   Flows:


    -   Self care: Asset to Order while Shop Addon


## Calls

-   Integration Procedure Action: VPL360_AssetToOrder

-   Integration Procedure Action: VPL360_SubmitFDOrder

-   Integration Procedure Action: VPL360_ValidateCart

-   Remote Action:


    -   Class: VPL360AssetManagementController

    -   Method: removePromoForItem


