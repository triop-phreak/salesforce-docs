---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9b9209936028ecb0bf355e08aa48a7dfe894f5586feb78b80df4da52229cd65
title: Insurance Quote Input Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-quote-input-node.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-input-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43d875f8faac15aaef4db07bdd7b3d621a2d195c46f44a08a047a05740f17d49
products:
  - Insurance
---

# Insurance Quote Input Node

Input representation of root quote line items and child quote line items of insurance quote.

## JSON Example


```nolang
quoteInputs: [
    {
      "productCode": "autoRoot",
      "instanceKeys": [
        "AutoRoot"
      ],
      "items": [
        {
          "productCode": "autoBundle",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle1"
          ],
          "attributes": {
            "avMake": "BMW",
            "avValue": "20000",
            "avYear": "2020",
            "AutoValueFactor": 5,
            "AutoAgeFactor": 6
          }
        },
        {
          "productCode": "autoDriver",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle1",
            "AutoDriver"
          ],
          "relatedRecords": [
            {
              "relatedRecordId": "001xx000003GYiEAAW",
              "relatedRecordObjName": "Account"
            },
            {
              "relatedRecordId": "001xx000003GYiEAAV",
              "relatedRecordObjName": "Contact"
            }
          ]
        },
        {
          "productCode": "autoComp",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle1",
            "AutoComp"
          ],
          "attributes": {
            "CompBasePremium": "750"
          }
        },
        {
          "productCode": "autoBundle",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle2"
          ],
          "attributes": {
            "avMake": "Audi",
            "avValue": "20000",
            "avYear": "2020",
            "AutoValueFactor": 5,
            "AutoAgeFactor": 6
          }
        },
        {
          "productCode": "autoDriver",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle2",
            "AutoDriver"
          ],
          "relatedRecords": [
            {
              "relatedRecordId": "001xx000003GYiEAAW",
              "relatedRecordObjName": "Account"
            },
            {
              "relatedRecordId": "001xx000003GYiEAAV",
              "relatedRecordObjName": "Contact"
            }
          ]
        },
        {
          "productCode": "autoCollision",
          "instanceKeys": [
            "AutoRoot",
            "AutoBundle2",
            "AutoCollision1"
          ],
          "attributes": {
            "CollisionBasePremium": "120"
          }
        }
      ]
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Insurance quote line items.|Optional|63.0|
|`attributes`|Map\<String, Object>|Insurance quote attributes key-value pairs.|Optional|63.0|
|`instanceKeys`|String[]|Product instance identifier of the quote line item.|Required|63.0|
|`items`|String[]|The JSON structure that contains user inputs for the products for which the quote is created.|Optional|63.0|
|`priceBookEntryId`|String|ID of the pricebook associated with the quote.|Optional|63.0|
|`productCode`|String|Product code of the associated product.|Required|63.0|
|`relatedRecords`|[Insurance Quote Related Record Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-related-record-input.md)[]|List of the related insurance quote records.|Required|62.0|

