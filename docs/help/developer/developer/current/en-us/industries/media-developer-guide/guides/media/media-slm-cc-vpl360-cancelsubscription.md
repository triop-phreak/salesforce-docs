---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2ea949f5549d20dfe140081f0f5118053480fe39ae2840d01f923a99b5bfd7a
title: VPL360_CancelSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-cancelsubscription.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fb7db137085eab48a37a137535c39b8dc1cb59677a1054ad11cb07c5f6de9df
products:
  - Media
---

# VPL360_CancelSubscription

This Integration Procedure cancels a customer's subscription after the cancellation procedure for the base package is initiated.

## Sample Input


```nolang
{
    "accountId": "0014W00002AHIXM"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|

## Sample Output


```nolang
{
  "error": true,
  "orderId": "8014W000000lIX2QAM"
}

```

## Called By

-   Components:


    -   Integration Procedure: VPL360_CancelAsset


## Calls

-   Data Mapper: DRFetchUOWStatus

-   Data Mapper: DRTurnOnUOW

-   Data Mapper: DRParseLoopOutput

-   Integration Procedure Action: VPL360_AssetToOrder

-   Remote Action:


    -   Class: VPL360AssetManagementController

    -   Method: removeAppliedPromo

-   Remote Action:


    -   Class: VPL360AssetManagementController

    -   Method: fetchRootAssetForAccount


