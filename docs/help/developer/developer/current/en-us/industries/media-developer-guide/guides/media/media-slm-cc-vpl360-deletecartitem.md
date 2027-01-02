---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 868b2ba5d277c597c09080b1ebe6e1377b125c7e5e3290aba8a2bd71939f9ccf
title: VPL360_DeleteCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-deletecartitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-deletecartitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960de25610ac683b978bb956f8e2698ae65f331aded9cf484ce773f1422334c7
products:
  - Media
---

# VPL360_DeleteCartItem

This Integration Procedure deletes an item from the cart.

## Sample Input


```nolang
{
    "itemId": "8024W000000iD3GQAU",
    "orderId": "8014W000000lHMDQA2"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|itemID|Required|
|orderId|Required|

## Sample Output


```nolang
{
  "message": "Successfully deleted.",
  "severity": "INFO",
  "code": "152"
}
```

## Called By

-   Flows:


    -   Self care: SelfCare Subscription Page Flow Asset Cancellation


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: deleteCartsItems


