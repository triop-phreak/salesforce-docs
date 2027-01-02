---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3872d351a13f03261aca23a907315ad18cef9f0c96adf4e0af018ac8da97a41
title: VPL360_OrderCancellationNonSignature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-ordercancellationnonsignature.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-ordercancellationnonsignature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcd5cd5f1d57f3e4db4e6d2a46769ccbe074e6bef9199892603b6e0046dc9133
products:
  - Media
---

# VPL360_OrderCancellationNonSignature

This Integration Procedure removes non signature assets with applied promotions.

## Sample Input


```nolang
{
    "fromCancelAsset": true,
    "itemId": "8024W000000iEuuQAE",
    "orderId": "8014W000000lIWEQA2"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|fromCancelAsset|Required|
|itemId|Required|
|orderId|Required|

## Sample Output


```nolang
{
  "code": "152",
  "severity": "INFO",
  "message": "Successfully deleted."
}

```

## Called By

-   Flows:


    -   Self care: Subscription Page Asset Cancellation


## Calls

-   Data Mapper: DRFetchPromoItem

-   Integration Procedure: VPL360_CancelCartItem

-   Integration Procedure: VPL360_DeleteCartItem


