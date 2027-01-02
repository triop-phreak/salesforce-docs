---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3d34ade71581c9ca13d25b8cb16b8c4643ecb547067d3889f21fe7d202fe97
title: Line Item Waterfall Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-line-item-waterfall-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-line-item-waterfall-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a88c2e336e3e3e1fe2b54aa4bf6d3f41720480ae669d9d35f16c525bc791368
products:
  - Revenue Cloud
---

# Line Item Waterfall Response

Output representation of the line item waterfall response.

## JSON Example


```nolang
{
       "currencyCode": "USD",
       "error": null,
       "executionEndTimestamp": "2023-07-31T20:11:29.625Z",
       "executionId": "gdLVwn2x1uats2xWMAjV",
       "executionStartTimestamp": null,
       "lineItemId": "item1",
       "success": true,
       "usageType":"Pricing",
       "output": {
          "quantity": "10",
          "netUnitPrice": "10",
          "subtotal": "100"
        },
        "waterfall": []
}

```

This sample response includes diagnostic data if you’ve enabled Advanced Logging settings under Salesforce Pricing from Setup.


```nolang
{
  "apiExecutionId": "395526033950891",
  "contextDefinitionVersionId": "11OSG000000Eiu12AC",
  "contextMappingId": "11jSG00001YqfHVYAZ",
  "currencyCode": "USD",
  "executionEndTimestamp": "2026-02-17T10:43:46.197Z",
  "executionId": "395527509949481",
  "executionStartTimestamp": "2026-02-17T10:43:44.063Z",
  "id": "0QLSG000001OXv84AG",
  "lineItemId": "0QLSG000001OXv84AG",
  "output": {
    "NetUnitPrice": 20,
    "TotalSubscriptionPrice": 40,
    "Subtotal": 40,
    "diagnosticData": {
      "lineItemId": "0QLSG000001OXv84AG",
      "exceptionDetails": {},
      "inputParams": {
        "ContributingNetUnitPrice": [
          100
        ],
        "ContributingSubTotal": [
          100
        ],
        "DerivedFormula": [
          "PERCENTAGE(ListPrice,10)",
          "PERCENTAGE(ListPrice,10)"
        ],
        "PRODUCT_REFERENCE_IDS": null,
        "Subtotal": 40,
        "Quantity": 2,
        "TransactionalListPrice": 0,
        "ContractId": null,
        "CurrencyIsoCode": "USD",
        "ContributingSource": [
          "Product",
          "Product"
        ],
        "isDerivedProcessed": true,
        "IsDerived": true,
        "NetUnitPrice": 20,
        "ContributingId": [
          "02iSG000001fenKYAQ",
          "0QLSG000001OXv74AG"
        ],
        "HeaderTotal": 100,
        "ContributingScope": [
          "NonTransactional",
          "Transactional"
        ],
        "Non-TransactionalListPrice": [
          100
        ],
        "ContributingProduct": [
          "01tSG00000CC6NhYAL",
          "01tSG00000CC6NhYAL"
        ],
        "LineItemId": "0QLSG000001OXv84AG",
        "hasError": false,
        "lineItemDetailId": "0QLSG000001OXv84AG",
        "lineItemDetailIndex": 1
      },
      "contributorCount": 2,
      "contributingLines": [
        {
          "ContributingNetUnitPrice": 100,
          "DerivedFormula": "PERCENTAGE(ListPrice,10)",
          "ContributingSubTotal": 100,
          "ContributingId": "0QLSG000001OXv84AG",
          "ContributingScope": "NonTransactional",
          "HeaderTotal": 100,
          "isSkipped": false,
          "Non-TransactionalListPrice": 100,
          "ContributingProduct": "01tSG00000CC6NhYAL",
          "TransactionalListPrice": 0,
          "hasError": false,
          "ContributingSource": "Product"
        },
        {
          "ContributingNetUnitPrice": null,
          "DerivedFormula": "PERCENTAGE(ListPrice,10)",
          "ContributingSubTotal": null,
          "ContributingId": "0QLSG000001OXv84AG",
          "ContributingScope": "Transactional",
          "HeaderTotal": 100,
          "isSkipped": false,
          "Non-TransactionalListPrice": null,
          "ContributingProduct": "01tSG00000CC6NhYAL",
          "TransactionalListPrice": 0,
          "hasError": false,
          "ContributingSource": "Product"
        }
      ]
    },
    "isParallelExecution": true,
    "SubscriptionNetUnitPrice": 20,
    "section-1-output": 40,
    "section-0-output": 40
  },
  "success": true,
  "usageType": "Pricing",
  "waterfall": [
    {
      "fieldToTagNameMapping": {
        "ContributingNetUnitPrice": "ContributorUnitPrice",
        "ContributingSubTotal": "ContributorTotalPrice",
        "DerivedFormula": "ContributorFormulaInput",
        "Subtotal": "ItemNetTotalPrice",
        "Quantity": "LineItemQuantity",
        "TransactionalListPrice": "ListPrice",
        "ContractId": "ItemContract",
        "CurrencyIsoCode": "CurrencyIsoCode",
        "PriceWaterfall": "price_water_fall",
        "ContributingSource": "ContributorSource",
        "IsDerived": "DerivedPricingAttribute",
        "NetUnitPrice": "NetUnitPrice",
        "ContributingId": "Contributor",
        "ContributingScope": "ContributorScope",
        "HeaderTotal": "TotalAmount",
        "Non-TransactionalListPrice": "ContributorListPrice",
        "ContributingProduct": "ContributorProduct",
        "LineItemId": "LineItem"
      },
      "hideWaterfall": false,
      "inputParameters": {
        "ContributingNetUnitPrice": [
          100
        ],
        "ContributingSubTotal": [
          100
        ],
        "DerivedFormula": [
          "PERCENTAGE(ListPrice,10)",
          "PERCENTAGE(ListPrice,10)"
        ],
        "Quantity": 2,
        "TransactionalListPrice": 0,
        "ContractId": null,
        "CurrencyIsoCode": "USD",
        "ContributingSource": [
          "Product",
          "Product"
        ],
        "IsDerived": true,
        "ContributingId": [
          "02iSG000001fenKYAQ",
          "0QLSG000001OXv74AG"
        ],
        "HeaderTotal": 100,
        "ContributingScope": [
          "NonTransactional",
          "Transactional"
        ],
        "Non-TransactionalListPrice": [
          100
        ],
        "diagnosticData": {
          "lineItemId": "0QLSG000001OXv84AG",
          "exceptionDetails": {},
          "inputParams": {
            "ContributingNetUnitPrice": [
              100
            ],
            "ContributingSubTotal": [
              100
            ],
            "DerivedFormula": [
              "PERCENTAGE(ListPrice,10)",
              "PERCENTAGE(ListPrice,10)"
            ],
            "PRODUCT_REFERENCE_IDS": null,
            "Subtotal": 40,
            "Quantity": 2,
            "TransactionalListPrice": 0,
            "ContractId": null,
            "CurrencyIsoCode": "USD",
            "ContributingSource": [
              "Product",
              "Product"
            ],
            "isDerivedProcessed": true,
            "IsDerived": true,
            "NetUnitPrice": 20,
            "ContributingId": [
              "02iSG000001fenKYAQ",
              "0QLSG000001OXv74AG"
            ],
            "HeaderTotal": 100,
            "ContributingScope": [
              "NonTransactional",
              "Transactional"
            ],
            "Non-TransactionalListPrice": [
              100
            ],
            "ContributingProduct": [
              "01tSG00000CC6NhYAL",
              "01tSG00000CC6NhYAL"
            ],
            "LineItemId": "0QLSG000001OXv84AG",
            "hasError": false,
            "lineItemDetailId": "0QLSG000001OXv84AG",
            "lineItemDetailIndex": 1
          },
          "contributorCount": 2,
          "contributingLines": [
            {
              "ContributingNetUnitPrice": 100,
              "DerivedFormula": "PERCENTAGE(ListPrice,10)",
              "ContributingSubTotal": 100,
              "ContributingId": "0QLSG000001OXv84AG",
              "ContributingScope": "NonTransactional",
              "HeaderTotal": 100,
              "isSkipped": false,
              "Non-TransactionalListPrice": 100,
              "ContributingProduct": "01tSG00000CC6NhYAL",
              "TransactionalListPrice": 0,
              "hasError": false,
              "ContributingSource": "Product"
            },
            {
              "ContributingNetUnitPrice": null,
              "DerivedFormula": "PERCENTAGE(ListPrice,10)",
              "ContributingSubTotal": null,
              "ContributingId": "0QLSG000001OXv84AG",
              "ContributingScope": "Transactional",
              "HeaderTotal": 100,
              "isSkipped": false,
              "Non-TransactionalListPrice": null,
              "ContributingProduct": "01tSG00000CC6NhYAL",
              "TransactionalListPrice": 0,
              "hasError": false,
              "ContributingSource": "Product"
            }
          ]
        },
        "ContributingProduct": [
          "01tSG00000CC6NhYAL",
          "01tSG00000CC6NhYAL"
        ],
        "LineItemId": "0QLSG000001OXv84AG"
      },
      "outputParameters": {
        "Subtotal": 40,
        "diagnosticData": {
          "lineItemId": "0QLSG000001OXv84AG",
          "exceptionDetails": {},
          "inputParams": {
            "ContributingNetUnitPrice": [
              100
            ],
            "ContributingSubTotal": [
              100
            ],
            "DerivedFormula": [
              "PERCENTAGE(ListPrice,10)",
              "PERCENTAGE(ListPrice,10)"
            ],
            "PRODUCT_REFERENCE_IDS": null,
            "Subtotal": 40,
            "Quantity": 2,
            "TransactionalListPrice": 0,
            "ContractId": null,
            "CurrencyIsoCode": "USD",
            "ContributingSource": [
              "Product",
              "Product"
            ],
            "isDerivedProcessed": true,
            "IsDerived": true,
            "NetUnitPrice": 20,
            "ContributingId": [
              "02iSG000001fenKYAQ",
              "0QLSG000001OXv74AG"
            ],
            "HeaderTotal": 100,
            "ContributingScope": [
              "NonTransactional",
              "Transactional"
            ],
            "Non-TransactionalListPrice": [
              100
            ],
            "ContributingProduct": [
              "01tSG00000CC6NhYAL",
              "01tSG00000CC6NhYAL"
            ],
            "LineItemId": "0QLSG000001OXv84AG",
            "hasError": false,
            "lineItemDetailId": "0QLSG000001OXv84AG",
            "lineItemDetailIndex": 1
          },
          "contributorCount": 2,
          "contributingLines": [
            {
              "ContributingNetUnitPrice": 100,
              "DerivedFormula": "PERCENTAGE(ListPrice,10)",
              "ContributingSubTotal": 100,
              "ContributingId": "0QLSG000001OXv84AG",
              "ContributingScope": "NonTransactional",
              "HeaderTotal": 100,
              "isSkipped": false,
              "Non-TransactionalListPrice": 100,
              "ContributingProduct": "01tSG00000CC6NhYAL",
              "TransactionalListPrice": 0,
              "hasError": false,
              "ContributingSource": "Product"
            },
            {
              "ContributingNetUnitPrice": null,
              "DerivedFormula": "PERCENTAGE(ListPrice,10)",
              "ContributingSubTotal": null,
              "ContributingId": "0QLSG000001OXv84AG",
              "ContributingScope": "Transactional",
              "HeaderTotal": 100,
              "isSkipped": false,
              "Non-TransactionalListPrice": null,
              "ContributingProduct": "01tSG00000CC6NhYAL",
              "TransactionalListPrice": 0,
              "hasError": false,
              "ContributingSource": "Product"
            }
          ]
        },
        "NetUnitPrice": 20
      },
      "pricingElement": {
        "adjustments": [
          {
            "NetUnitPrice": 10,
            "ContributingId": "02iSG000001fenKYAQ",
            "ContributingScope": "NonTransactional",
            "ContributingProduct": "01tSG00000CC6NhYAL",
            "ContributingSource": "Product"
          },
          {
            "NetUnitPrice": 10,
            "ContributingId": "0QLSG000001OXv74AG",
            "ContributingScope": "Transactional",
            "ContributingProduct": "01tSG00000CC6NhYAL",
            "ContributingSource": "Product"
          }
        ],
        "elementType": "DerivedPricing",
        "name": "Derived Price"
      },
      "profileAccess": [],
      "sequence": 3,
      "tasksInfo": [
        {
          "executionEndTimestamp": "2026-02-17T10:43:46.077280883Z",
          "executionStartTimestamp": "2026-02-17T10:43:46.037719198Z",
          "taskName": "DerivedPrice-DerivedCalculate"
        },
        {
          "executionEndTimestamp": "2026-02-17T10:43:45.657762503Z",
          "executionStartTimestamp": "2026-02-17T10:43:45.657283237Z",
          "taskName": "DerivedPrice-UpdateCalculationPayload"
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`context​Definition​VersionId`|String|Context definition version ID of the pricing procedure.|Small, 60.0|60.0|
|`context​MappingId`|String|Context mapping ID of the record.|Small, 60.0|60.0|
|`currency​Code`|String|Currency code. For example, USD or INR.|Small, 60.0|60.0|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Details of any errors.|Small, 60.0|60.0|
|`execution​End​Timestamp`|String|End timestamp of procedure execution.|Small, 60.0|60.0|
|`execution​Id`|String|Execution ID of a particular execution of a pricing procedure.|Small, 60.0|60.0|
|`execution​Start​Timestamp`|String|Start timestamp of procedure execution.|Small, 60.0|60.0|
|`line​ItemId`|String|Line item ID for which the price is being calculated.|Small, 60.0|60.0|
|`output`|Map\<String, Object>|Output of the pricing procedure.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 60.0|60.0|
|`usage​Type`|String|Usage type of the waterfall log record.|Small, 62.0|62.0|
|`waterfall`|[Pricing Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-water-fall-response.md)[]|Details of the price waterfall.|Small, 60.0|60.0|

