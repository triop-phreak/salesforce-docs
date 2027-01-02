---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c749ccd6ae5da987bd8f8b6fdb7619eabd5a42561369ac248e8ec6ecd1d6fee
title: VPL360_RevokeCancellation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-revokecancellation.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-revokecancellation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab80275d67c61ca921fb9aaeed40ff79186287f49cd934e47046ae8b489880d3
products:
  - Media
---

# VPL360_RevokeCancellation

This Integration Procedure revokes the cancellation of an asset.

## Sample Input


```nolang
{
    "AssetId": "02i4W00000EQbzL"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AssetId|Required|

## Sample Output


```nolang
{
  "msg": "Your cancellation has been Revoked Successfully. Please enjoy our services",
  "errorCode": "INVOKE-200",
  "error": "OK"
}

```

## Called By

-   Flows:


    -   Self care: Subscription page, Order Cancellation

-   Components:


    -   LWC: vplS360SelfCareSubscriptionAddOnsList.js

    -   LWC: vplS360SelfCareSubscriptionBasePack.js


## Calls

-   Remote Action:


    -   Class: VPLS360RevokeCancellation

    -   Method: revokeCancel


