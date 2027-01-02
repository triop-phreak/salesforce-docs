---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f1fd3c3a1b06215de298ae746becaeb1687ce8f8be9fd8cf46c2782c7d7963b
title: VPL360_ShopAddOnPreProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-shopaddonpreprocess.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-shopaddonpreprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 263338c99cc06a308a60be9008032160e1216b53e71b6c70e5756c2efafb102d
products:
  - Media
---

# VPL360_ShopAddOnPreProcess

This Integration Procedure fetches the assets with promotions which are associated with an account.

## Sample Input


```nolang
{
    "AccountId": "0014W00002C0J1u"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{
  "assetIdSet": [
    "02i4W00000EQbIuQAL",
    "02i4W00000EQbIyQAL",
    "02i4W00000EQbUMQA1",
    "02i4W00000EQbUIQA1"
  ],
  "totalRecurringCost": 15,
  "productCodeList": "VPL-Platform,VPL-PlaySports,VPL-PlaySports,VPL-Platform",
  "assetIdList": "02i4W00000EQbIuQAL,02i4W00000EQbIyQAL,02i4W00000EQbUMQA1,02i4W00000EQbUIQA1",
  "promoSet": [
    "VPLS360-Promo",
    "VPLSports-Promo"
  ],
  "errorCode": "INVOKE-200",
  "error": "OK"
}

```

## Called By

-   Flows:


    -   Self care: Subscription page

-   Components:


    -   LWC: vplS360SelfCareSubscriptionAddOnsList.js

    -   Omniscript: vpls360csr_BuyAddonsV3_English


## Calls

-   Remote Action:


    -   Class: VPLS360ShopAddOn

    -   Method: fetchAssetsWithPromo


