---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc6d7f07fab4d77efa188296dae96ff968fb6620261b580cce24fe8f49aa69de
title: DRgetOrderInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drgetorderinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drgetorderinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a425c116ace244cb2b9ee180ef0d834c9c31f8e374d80640920fe41922e39eea
products:
  - Media
---

# DRgetOrderInfo

This Omnistudio Data Mapper gets information about an order item and returns the value true or false for signature products.

## Sample Input


```nolang
{
    "itemId": "8024W000006KLKMQA4",
    "orderId": "8014W000002MbVjQAK"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|
|orderId|Required|

## Sample Output


```nolang
{
  "Item": {
    "isSignature": false
  }
}

```

## Called By

-   Workflow: Web shop Order Confirmation


    -   LWC: vplS360CartComponent.js


        -   Integration Procedure: VPLS360_notifyUser


