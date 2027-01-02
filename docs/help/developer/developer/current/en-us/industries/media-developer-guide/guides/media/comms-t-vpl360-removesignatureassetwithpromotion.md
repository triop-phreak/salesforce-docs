---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea77401da0bd4820dafcc2934d43f331faa51326656e2b7627710ba79e4e2b6b
title: VPL360_RemoveSignatureAssetWithPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-removesignatureassetwithpromotion.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-removesignatureassetwithpromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a39e86b39b3adfeba01ca94d59760e40c7b626629f7bc726dc7c82b7c34679
products:
  - Media
---

# VPL360_RemoveSignatureAssetWithPromotion

This Integration Procedure removes a signature product or asset which has an applied promotion.

## Sample Input


```nolang
{
    "AppliedPromoId": "a014W000013MUabQAG",
    "accountId": "0014W00002BuloZ",
    "assetId": "02i4W000005CDAoQAO",
    "requestDate": "2021-01-13"
  }

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|AppliedPromoId|Required|
|assetId|Required|
|requestDate|Required|

## Sample Output


```nolang
{
  "RemoveSignatureAssetWithPromotion": {
    "code": "152",
    "severity": "INFO",
    "message": "Successfully deleted."
  },
  "orderId": "8014W000000lIWnQAM"
}

```

## Called By

-   Flows:


    -   Self care: Subscription page Flow Asset Cancellation

-   Components:


    -   VPL360_CancelAssetItem


## Calls

-   Integration Procedure Action: VPL360_AssetToOrder

-   Integration Procedure Action: VPL360_DeleteCartItem

-   Integration Procedure Action: VPL360_ValidateCart

-   Remote Action:


    -   Class: VPL360AssetManagementController

    -   Method: handleSignaturePackageRemoval

-   Remote Action:


    -   Class: VPL360AssetManagementController

    -   Method: fetchRelatedAssetsForPromo


