---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4857012bea4633ae26901d66f2bcb3d43460b9512801ef74ada5e6eab8287d74
title: DRFetchPromoItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drfetchpromoitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchpromoitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce0c6f7adec2d71fc291f4afc571134db5704b02779c794317ca82c14c170c5b
products:
  - Media
---

# DRFetchPromoItem

This Omnistudio Data Mapper fetches the promotion ID associated with an order item.

## Sample Input


```nolang
{
    "itemId": "8024W000004N8yMQAS"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|

## Sample Output


```nolang
{
  "PromoId": "a344W000001K8VVQA0",
  "Id": "a334W000001AeEuQAK"
}
```

## Called By

-   Workflow: Self care Subscription page; Asset Cancellation


    -   Integration Procedure: VPL360_OrderCancellationNonSignature


