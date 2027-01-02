---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3f64d8711529b5689301258a143f850cab07c167888d71da01ae9c33d2bbae
title: VPL360CancelCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360cancelcartitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360cancelcartitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aaba55ca5076975af2c1d71ecf2a97559aaa3a69aee82103a355770803cc919
products:
  - Media
---

# VPL360CancelCartItem

This Integration Procedure is used to cancel an item in the cart.

## Sample Input


```nolang
{
    "cartId": "8014W000000lI1B",
    "itemIds": "8024W000000iE53",
    "price": "true",
    "validate": "true"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|cartId|Required|
|itemIds|Required|
|price|Required|
|validate|Required|

## Sample Output


```nolang
"{
  ""code"": ""152"",
  ""severity"": ""INFO"",
  ""message"": ""Successfully deleted.""
}"

```

## Called By

-   Components:


    -   Integration Procedure: VPL360_OrderCancellationNonSignature


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: cancelCartItems


