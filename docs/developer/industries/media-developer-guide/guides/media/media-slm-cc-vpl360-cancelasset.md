---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 292aba5dd20a95aece3468174f759fe773a79c7735cfc657a304a8399b7eee29
title: VPL360_CancelAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-cancelasset.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cada9f7173708d9899727fd4aea2b8f02e4593972bc29bcf7c33baaf15d33217
products:
  - Media
---

# VPL360_CancelAsset

This Integration Procedure initiates the cancellation of an active asset for a customer in self care.

## Sample Input


```nolang
{
    "accountId": "0014W00002AgXmWQAV",
    "assetId": "02i4W00000EQbUNQA1",
    "cancelSubscription": "false"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|assetId|Required|
|cancelSubscription|Required|

## Sample Output


```nolang
{
  "CancelAssetItem": {
    "RelatedAssetDetails": "",
    "UpdateRelatedAssets": false,
    "error": false,
    "orderId": "8014W000001Zl2RQAS"
  },
  "SubmitFDO": "Order queued successfully.",
  "UpdateAsset": {
    "error": "OK",
    "errorCode": "INVOKE-200",
    "msg": "Assets Updated"
  }
}
	

```

## Called By

-   Flows:


    -   Self care: Subscription Page Active Asset Cancellation

-   Components:


    -   LWC: vplS360SelfCareSubscriptionAddOnsList.js


## Calls

-   Integration Procedure: VPL360_CancelAssetItem

-   Integration Procedure: VPL360_CancelSubscription

-   Integration Procedure: VPL360_SubmitFDOrder

-   Remote Action: UpdateAssetStatusApex


    -   Class: VPL360AssetManagementController

    -   Method: updateAssetStatus


