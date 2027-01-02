---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6764c042294a2c721103cd8596f4f5ca03ebdfcc6d2776d65a17a2931b8b2d8d
title: VPL360_PreValidateOrderCancellation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-prevalidateordercancellation.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-prevalidateordercancellation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988180b784b0ef18ae556aaabff1f9bbe7c50b671be6bbcd381fb190c7a3c2a0
products:
  - Media
---

# VPL360_PreValidateOrderCancellation

This Integration Procedure is used to determine whether an order is eligible for cancellation.

## Sample Input


```nolang
{
    "orderId": "8014x000000TTVVAA4"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|orderId|Required|

## Sample Output


```nolang
{
  "canCancel": true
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


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: unfreezeOrder

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: preValidate


