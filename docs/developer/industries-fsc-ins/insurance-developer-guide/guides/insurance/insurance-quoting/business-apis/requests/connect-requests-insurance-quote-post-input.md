---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b3911010d0018f87fae13b21536df5c69c360d9f1a30ed48e863e4571dca748
title: Insurance Quote Post Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-quote-post-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-post-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d615247eec8e13fd110ad164fce93ecafc7ed625e55af5e964b81c5370070f1
products:
  - Insurance
---

# Insurance Quote Post Input

Input representation details to create insurance quote.

## JSON Example


```nolang
{
  "quoteName": "Auto Insurance Quote",
  "effectiveDate": "2024-06-30T00:00:00.000Z",
  "expirationDate": "2025-07-28T00:00:00.000Z",
  "opportunityId": "006xx000001a2odAAA",
  "transactionType": "AutoTransactionType",
  "salesTransactionTypeId": "1Chxx0000004C92CAE",
  "priceBookId": "01sxx0000005ptpAAA",
  "configOptions": {
    "executePricing": false,
    "validateProductCatalog": false,
    "executeConfigurationRules": false,
    "executeQualificationRules": false
  },
  "options": {
    "saveQuote": true,
    "productSellingModel": "One Time"
  },
  "quoteInputs": [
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
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account associated with the quote that’s being created.|Optional|63.0|
|`additionalFields`|Map\<String, Object>|Additional fields that are used to create insurance quote.|Optional|63.0|
|`configOptions`|[Insurance Quote Config Options](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-config-options.md)[]|The JSON structure that includes the options for configuration.|Optional|63.0|
|`contextId`|String|ID of the context that’s used for creating the quote.|Optional|63.0|
|`effectiveDate`|String|Date that the quote is effective from.|Required|63.0|
|`expirationDate`|String|Expiration date of the quote.|Optional|63.0|
|`opportunityId`|String|ID of the opportunity associated with the quote.|Optional|63.0|
|`options`|[Insurance Quote Options](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-options.md)[]|Insurance Quote Options.|Optional|63.0|
|`priceBookId`|String|ID of the pricebook associated with the quote.|Optional|63.0|
|`pricingProcedure`|String|Pricing Procedure for insurance quote.|Optional|63.0|
|`quoteInputs`|[Insurance Quote Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-input-node.md)[]|The JSON structure that contains user inputs for the products for which the quote is being created.|Required|63.0|
|`quoteName`|String|Name of the quote.|Optional|63.0|
|`ratingDate`|String|Date of the rating quote.|Optional|63.0|
|`salesTransactionTypeId`|String|ID of the sales transaction type.|Optional|63.0|
|`transactionType`|String|Type of the transaction.|Optional|63.0|

