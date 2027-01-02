---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22564135bc9d05b3c2644eb2f13cc04d2312cad6adecac8ec5b5f8750970fcc8
title: getAccounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/copy-promotion-getaccounts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad6f25e29d58f8fde20a640f5b8ddca0473589cf5f8fe3dc0a453f9329b1cb66
products:
  - Consumer Goods
---

# getAccounts

This method returns the list of accounts valid for the target promotion. Target promotion timeframe is calculated by the difference in days between the original promotion date and the new date.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|
|inStoreDateFrom|String|YES|New start date of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "CopyPromotionWizardCallable",
    "method": "getAccounts",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }",
        "inStoreDateFrom": "{! promoDateFrom }"
    }
}
```

## Response Sample


```nolang
[
    {
        "Name": "*Kroger Atlanta",
        "Id": "0012X000023GAClQAO"
    },
    {
        "Name": "*Kroger Store #201",
        "Id": "0012X000023GACxQAO"
    },
    {
        "Name": "*Safeway South-East",
        "Id": "0012X000023GAC5QAO"
    },
    {
        "Name": "+Kroger Detroit",
        "Id": "0012X000023GACWQA4"
    }
]
```

## Response Properties

|Name|Description|
|----|-----------|
|Id|ID of the Account.|
|Name|Name of the Account.|

