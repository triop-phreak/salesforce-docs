---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72acc34e08f7beee2ada204c6b16b453d1a6677d82247bac5d676f7392a39d54
title: VPL360_CancelOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-cancelorder.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6909970cc40e260c4bdf107e9df09a73ec9f27dba590a21cb107daed6c5c78de
products:
  - Media
---

# VPL360_CancelOrder

This Integration Procedure cancels an item in an order which is in progress and has not reached the point of no return (PONR).

## Sample Input


```nolang
{
    "cancelOrder": "false",
    "itemId": "8024W000004MtWeQAK",
    "orderId": "8014W000001Zl6EQAS"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|cancelOrder|Required|
|itemId|Required|
|orderId|Required|

## Sample Output


```nolang
{
  "RemoveLineItem": {
    "message": "Product {0} is successfully cancelled.",
    "severity": "INFO",
    "code": "CANCEL-1051"
  },
  "supplementalOrderId": "8014W000001Zl6JQAS"
}

```

## Called By

-   Flows:


    -   Self care: Subscription page, Order Cancellation

-   Components:


    -   LWC: vplS360SelfCareSubscriptionAddOnsList.js

    -   LWC: vplS360SelfCareSubscriptionBasePack.js


## Calls

-   Data Mapper: DRGetOrderInfo

-   Integration Procedure: VPL360_RemoveLineItem

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: unfreezeOrder

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: createSupplementalOrder


