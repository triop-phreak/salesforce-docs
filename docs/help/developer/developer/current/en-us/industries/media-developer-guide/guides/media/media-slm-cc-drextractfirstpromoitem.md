---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb6b5986433d6c0886f11fd0706e2a976879ece6c48727d1ad39a7de286bd06
title: DRExtractfirstPromoItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drextractfirstpromoitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drextractfirstpromoitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af385c83723a226d411f6cb4a862a842206120054e04d75d51edfcc62fd7c187
products:
  - Media
---

# DRExtractfirstPromoItem

This Omnistudio Data Mapper extracts the promotional item with the promotion ID, for the specified product codes.

## Sample Input


```nolang
{
  "Promo": [
    {
      "ProdCode": "VPL-PlayBundesliga"
    },
    {
      "ProdCode": "VPL-PlayMarvel"
    },
    {
      "ProdCode": "VPL-PlayDisney"
    }
  ]
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ProdCode|Required|
|Promo|Required|

## Sample Output


```nolang
{
  "Promo": [
    {
      "Promoitem": {
        "Name": "PromotionItem__ca3x3h000000LkS6",
        "vlocity_cmt__ProductId__c": "01t4W00000CYET4QAP"
      },
      "ProductCode": "VPL-PlayBundesliga",
      "Id": "a3z4W000000gnY3QAI"
    },
    {
      "Promoitem": {
        "Name": "PromotionItem__ca3x3h000000LkNZ",
        "vlocity_cmt__ProductId__c": "01t4W00000CYESuQAP"
      },
      "ProductCode": "VPL-PlayDisney",
      "Id": "a3z4W000000gnY2QAI"
    },
    {
      "Promoitem": {
        "Name": "PromotionItem__ca3x3h000000LkRm",
        "vlocity_cmt__ProductId__c": "01t4W00000CYESnQAP"
      },
      "ProductCode": "VPL-PlayMarvel",
      "Id": "a3z4W000000gnY2QAI"
    }
  ]
}

```

## Called By

-   Workflow: Recommendation

    -   LWC: vplS360Bundesliga.js

        -   Integration Procedure: VPL360_IPExtractPromo

