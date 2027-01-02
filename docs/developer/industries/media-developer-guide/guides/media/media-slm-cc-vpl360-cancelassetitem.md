---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b51ce20f4bb165221a7f9e0cba3fded2bc373709fdc117c9ecdd49c3dbc3614d
title: VPL360_CancelAssetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-cancelassetitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelassetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a79c67718ac31697f79a889f428314abcdd7860268e3d977ca9d4bd7a52d62b5
products:
  - Media
---

# VPL360_CancelAssetItem

This Integration Procedure cancels an asset item in a Future Dated Order (FDO).

## Sample Input


```nolang
{
    "accountId": "0014W00002AgXmWQAV",
    "assetId": "02i4W00000EQbUMQA1"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|assetId|Required|

## Sample Output


```nolang
{
    "RelatedAssetDetails": "",
    "UpdateRelatedAssets": false,
    "error": false,
    "orderId": "8014W000001Zl2WQAS"
}

```

## Called By

-   Flows:


    -   Self care: Subscription Page Active Asset Cancellation


## Calls

-   Data Mapper: DRFetchAssetInfo

-   Data Mapper: DRFetchOrderItem

-   Integration Procedure: VPL360_AssetToOrder

-   Integration Procedure: VPL360_DeleteCartItem

-   Integration Procedure: VPL360_OrderCancellationNonSignature

-   Integration Procedure: VPL360_RemoveSignatureAssetWithPromotion


