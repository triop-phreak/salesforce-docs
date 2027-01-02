---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbee12f52898f0b33701c81590329c80d369204b9ebc2e0727b1e7f7a4085c18
title: VPL360_DeleteCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-deletecartitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-deletecartitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3f1dc20802f5c4dcb1fb7b40c019d89858f186622a7551862c47bdea1d04b3b
products:
  - Media
---

# VPL360_DeleteCartItem

This Integration Procedure is used to delete an item from the cart.

## Sample Input


```nolang
{
    "itemId": "8024W000000iE53",
    "orderId": "8014W000000lI1B"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|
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

-   Components:


    -   Integration Procedure: VPL360_OrderCancellationNonSignature


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: deleteCartsItems


