---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccb4b80c9b4632bc82fb2bfe726636be529c536974366b489c1b5fc316a2616f
title: getAccounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/getaccounts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/getaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a079aae3a65bb27db1814586c37318be800970eae8b8159bd3910f10bbf37ef
products:
  - Consumer Goods
---

# getAccounts

This method returns the list of accounts valid for the period defined by the input date from and the date through.

## Input Parameters

|Name|Description|
|----|-----------|
|dateFrom|Valid account start date|
|dateThru|Valid account end date|

## Input Sample


```nolang

{
    "class": "NewPromotionWizardCallable",
    "method": "getAccounts",
    "cache": true,
    "params": {
        "dateFrom": "{! promoDateFrom }",
        "dateThru": "{! promoDateThru }"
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

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|Account SFDC ID|
|Name|Account Name.|

