---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db76c94b0ba49b3877d421c64aa0ed9e7b3224f197ac40ac8d647098413c4af7
title: getPromotionKPIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/getpromotionkpis.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/getpromotionkpis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33997d9fdf85c4c2dda5231e3704605f4553a355b3a66b13d68f4d38fc9d8fe7
products:
  - Consumer Goods
---

# getPromotionKPIs

This method returns the list of editable and editable calculated KPIs on promotion level for the input promotion template

## Input Parameters

|Name|Description|
|----|-----------|
|promoTemplate|SFDC ID of the promotion template.|

## Input Sample


```nolang
{
    "class": "NewPromotionWizardCallable",
    "method": "getPromotionKPIs",
    "params": {
        "promoTemplate": "{! promoTemplate.Id }"
    },
    "cache": true
}
```

## Response Sample


```nolang
[
    {
        "ValueDecimalPlaces": 0,
        "Name": "Promotion Volume",
        "Id": "PromoPlanSellOutVol"
    },
    {
        "ValueDecimalPlaces": 2,
        "Name": "Promoted Price",
        "Id": "PromoPlanPromotedPrice"
    }
]
```

## Response Properties

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|KPI name|
|Name|KPI description label.|
|ValueDedimalPlaces|Maximum number of decimal places expected for a value of the KPI based on the KPI Type<br/>Possible Values:<ul><li>Money: 2</li><li>Percentage: 2</li><li>Price: 2</li><li>Volume: 0</li><li>None: 10</li></ul>|

