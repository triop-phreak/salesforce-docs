---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 316bc10c6cd77a255c1232d69d72b9f5bc8f571ac4bc1ec36f3b4ad537da91b1
title: getAccountSets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/copy-promotion-getaccountsets.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getaccountsets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4d4ba8a9aa5ddad51234e575f20a78a94c62c57150640d5a6a4a453c4a63390
products:
  - Consumer Goods
---

# getAccountSets

This method returns the list of account sets valid for the target promotion. Target promotion timeframe is calculated by the difference in days between the original promotion date and the new date.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|
|inStoreDateFrom|String|YES|New start date of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "CopyPromotionWizardCallable",
    "method": "getAccountSets",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }",
        "inStoreDateFrom": "{! promoDateFrom }"
    }
}
```

## Response Sample


```nolang
[[
    {
        "Name": "Prio A customers in Area 47*",
        "Id": "a0G2X00002jffpwUAA"
    },
    {
        "Name": "seg15feb2021",
        "Id": "a0G7R00002n1zzoUAA"
    },
    {
        "Name": "South",
        "Id": "a0G2X00002jffpzUAA"
    }
]
```

## Response Properties

|Name|Description|
|----|-----------|
|Id|ID of the Account.|
|Name|Name of the Account.|

