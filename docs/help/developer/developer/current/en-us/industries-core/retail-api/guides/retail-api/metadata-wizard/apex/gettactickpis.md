---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80c308acff283c0ef56cd1158a6fe02887867a8004d21d093f0f2fbe73ce6f15
title: getTacticKPIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/gettactickpis.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/gettactickpis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8334fb1732ff22419caaabe70477bb81dabd537a1417048e1f4e9b32de8e63
products:
  - Consumer Goods
---

# getTacticKPIs

This method returns the list of editable and editable calculated KPI's on tactic level for the input ppromotion template and tactic template. It returns all the possible KPI's that are part of the tactic template defined KPI subset in the order defined by the sort field.

## Input Parameters

|Name|Description|
|----|-----------|
|promoTemplate|SFDC ID of the promotion template.|
|tacticTemplate|SFDC ID of the tactic template.|

## Input Sample


```nolang

{
    "class": "NewPromotionWizardCallable",
    "method": "getTacticKPIs",
    "params": {
        "promoTemplate": "{! promoTemplate.Id }",
        "tacticTemplate": "{! tacticTemplate.Id }"
    },
    "cache": true
}
```

## Response Sample


```nolang
[
    {
        "ValueDecimalPlaces": 10,
        "Name": "Variable Amount",
        "Id": "ProVarAmountPriceCut"
    },
    {
        "ValueDecimalPlaces": 2,
        "Name": "Fixed Amount",
        "Id": "ProFixedAmountLumpSum"
    }
]
```

## Response Properties

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|KPI name|
|Name|KPI description label.|
|ValueDedimalPlaces|Maximum amount of decimal places expected for a value of the KPI based on the KPI type:<br/>Possible Values:<ul><li>Money: 2</li><li>Percentage: 2,</li><li>Price: 2</li><li>Volume: 0</li><li>None: 10</li></ul>|

