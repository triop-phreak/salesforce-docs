---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f115f957a8c10e565dbb74c03f7e3b038fcb5e966f30baefbea97337cdd8796
title: getProducts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/getproducts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/getproducts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56bc6ffc99adbe63fbac02656ff55fd024861b1235724713f6c269c53ae3c8aa
products:
  - Consumer Goods
---

# getProducts

This method returns the list of tactic templates related to the input promotion template.

## Input Parameters

|Name|Description|
|----|-----------|
|level|The product level to be retrieved.|
|dateFrom|Start date of the promotion.|
|dateThru|End date of the promotion.|
|promotionTemplate|ID of the promotion template.|
|accountOrAccountSet|Account or account set of the promotion.|

## Input Sample


```nolang
{
    "class": "NewPromotionWizardCallable",
    "method": "getProducts",
    "params": {  
        "level": "Brand",
        "dateFrom": "{! promoDateFrom }",
        "dateThru": "{! promoDateThru }",
        "promotionTemplate": "{! promoTemplate.Id }",
        "accountOrAccountSet": "{! if(promoTemplate.AnchorType, if(promoTemplate.AnchorType == 'CustomerSet', promoAnchorAccountSet.Id, promoAnchorAccount.Id), '') }"
    },
    "cache": true
}
```

## Response Sample


```nolang
[
    {
        "Id": "a2L2X00000Bw3MfUAJ",
        "Name": "Beverages Adv. Material"
    },
    {
        "Id": "a2L2X00000Bw3MqUAJ",
        "Name": "Big Pizza"
    },
    {
        "Id": "a2L2X00000Bw3MoUAJ",
        "Name": "Cakes"
    },
    {
        "Id": "a2L2X00000Bw3MeUAJ",
        "Name": "Caspro Adv. Material"
    }
]
```

## Response Properties

This method returns a list of items with the following properties:

|Name|Description|
|----|-----------|
|Id|Product SFDC ID|
|Name|Product description value.|

