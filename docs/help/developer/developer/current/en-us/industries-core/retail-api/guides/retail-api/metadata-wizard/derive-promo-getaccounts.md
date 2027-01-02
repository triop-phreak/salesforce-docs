---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d621d2d1bc527c873c73b5e7819a80d3fc06b3bb13ef90972bd381e205f2fa
title: getAccounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/derive-promo-getaccounts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/derive-promo-getaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 235211b86d6607def399970e90cb5a67bc8d724fd7e2099c9a4694332e91d8f5
products:
  - Consumer Goods
---

# getAccounts

This method returns the list of accounts valid for the target derived promotion.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|
|inStoreDateFrom|String|NO|New start date of the promotion. If not provided, then the source promotion dates are considered.|

## Input Sample


```nolang
"source": {
    "class": "DerivePromotionWizardCallable",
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

