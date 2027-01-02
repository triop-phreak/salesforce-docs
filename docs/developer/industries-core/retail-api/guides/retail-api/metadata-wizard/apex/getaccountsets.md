---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ec28721d648021efbfe511f2e10f1f997563c04fe394414e4f7d487cc7c5a2b
title: getAccountSets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/getaccountsets.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/getaccountsets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31e9591e74c9de76939486a0e23f37b710d5feaaf3bf3ab1f91e68e9f0a6fb46
products:
  - Consumer Goods
---

# getAccountSets

This method returns the list of account sets valid for the period defined by the input date from and date through.

## Input Parameters

|Name|Description|
|----|-----------|
|dateFrom|Valid Account start date|
|dateThru|Valid Account end date|

## Input Sample


```nolang
{
    "class": "NewPromotionWizardCallable",
    "method": "getAccountSets",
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

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|Account Set SFDC Id|
|Name|Account Set Name.|

