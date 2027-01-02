---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0eec32d8e4b4f20b0d2ea4773f7835be040b0d6a8b852ba5c8918793e5b38f12
title: getTacticCompensationModels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/gettacticcompensationmodels.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/gettacticcompensationmodels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cd30253051cb2abeca3f814f59c8816c74a41ba65e69864697730493f340635
products:
  - Consumer Goods
---

# getTacticCompensationModels

This method returns the list of valid compensation model values for a tactic template based on the tactic template defined tactic record type.

## Input Parameters

|Name|Description|
|----|-----------|
|tacticTemplate|SFDC ID of the tactic template.|

## Input Sample


```nolang
{
    "class": "NewPromotionWizardCallable",
    "method": "getTacticCompensationModels",
    "params": {
        "tacticTemplate": "{! tacticTemplate.Id }"
    },
    "cache": true
}
```

## Response Sample


```nolang
[
    {
        "Name": "Per Case",
        "Id": "PerCase"
    },
    {
        "Name": "Percentage",
        "Id": "Percentage"
    }
]
```

## Response Properties

This method returns the list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|Value for the compensation model|
|Name|Label for the compensation model|

