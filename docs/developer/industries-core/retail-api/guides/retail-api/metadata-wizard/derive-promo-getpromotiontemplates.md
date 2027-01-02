---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35b4b95c37ff86c10e9a888772ad79488650bd1f83d8e581c5e4204aaef55b01
title: getPromotionTemplates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/derive-promo-getpromotiontemplates.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/derive-promo-getpromotiontemplates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4081be239221b5a359968b26d0aa6312daf467baa596c414021ecf7dfc8521c
products:
  - Consumer Goods
---

# getPromotionTemplates

This method returns the list of possible Promotion Templates for derive workflow.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "DerivePromotionWizardCallable",
    "method": "getPromotionTemplate",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }"
    }
}
```

## Response Sample


```nolang
[
    {
        "Name": "Customer Promotion",
        "Id": "a2a2X000004L7xPQAS"
    }
]
```

## Response Properties

|Name|Description|
|----|-----------|
|Id|ID of the Promotion Template.|
|Name|Name of the Promotion Template.|

