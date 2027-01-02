---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2636822731cd2963691ac69c62088eb6475ab040ac54783818851356a42cfd78
title: getTacticTemplates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/gettactictemplates.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/gettactictemplates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 365c2ca7efe00d3f3513ecbfbeeacf257d91ae9cc6629d07476d40c8b2562177
products:
  - Consumer Goods
---

# getTacticTemplates

This method returns the list of tactic templates related to the input promotion template.

## Input Parameters

|Name|Description|
|----|-----------|
|promoTemplate|SFDC ID of the promotion template.|

## Input Sample


```nolang
{
    "class": "NewPromotionWizardCallable",
    "method": "getTacticTemplates",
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
        "Id": "a3B2X00000167f3UAA",
        "Name": "Price Cut"
    },
    {
        "Id": "a3B2X00000167f4UAA",
        "Name": "Promo Advertising"
    }
]  
```

## Response Properties

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|SFDC ID of the Tactic template|
|Name|Description value of the Tactic template.|

