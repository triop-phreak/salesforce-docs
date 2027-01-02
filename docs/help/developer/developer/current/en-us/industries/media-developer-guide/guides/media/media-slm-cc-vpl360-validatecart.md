---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cbcd5a540832f3d484ebc020aa543dce6a84566550e023e068b2ee23af0ff4d
title: VPL360_ValidateCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-validatecart.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-validatecart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8511e1ac985a2b77769290e1dec068aabb7797d3bae36badc7a4f1c19be90a
products:
  - Media
---

# VPL360_ValidateCart

This Integration Procedure is used to validate a cart ID or order ID.

## Sample Input


```nolang
{
    "orderId": "8014W000000lI1B",
    "price": "true",
    "validate": "true"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|orderId|Required|
|price|Required|
|validate|Required|

## Sample Output


```nolang
{
  "messages": [],
  "totalSize": 0
}

```

## Called By

-   Components:


    -   Integration Procedure: VPL360_RemoveSignatureAssetWithPromotion


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: runCartValidation


