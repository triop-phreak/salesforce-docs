---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f2198f6de262a6fe6ba93ef3d9c85cf0e24ac88e25a55fd03f13198d033f48c
title: VPL360_SubmitFDOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-submitfdorder.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-submitfdorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81ed94822872eda14478cef959f7849ae71924029fee2057c096bb3ecacf3c24
products:
  - Media
---

# VPL360_SubmitFDOrder

This Integration Procedure submits the Future Dated Order (FDO) for cancellation.

## Sample Input


```nolang
{
   "CartID" : "8014W000001Zl2RQAS"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|CartID|Required|

## Sample Output


```nolang
{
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


    -   Self care: Subscription Page, Active Asset Cancellation

-   Components:


    -   VPL360_CancelAsset


## Calls

-   Remote Action: SubmitOrder


    -   Class: SubmitOrderService

    -   Method: canSubmitOrder


