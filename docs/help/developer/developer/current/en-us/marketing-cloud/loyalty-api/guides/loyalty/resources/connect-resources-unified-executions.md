---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5b9929ad2adc11b9b449da4723db2851e4ecc6497a844422d4cbc47f075d0aa
title: Unified Executions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-unified-executions.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unified-executions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b3f754d3b8c707e6392564d67da0a56960738c243030193a8b397ee808b548a
products:
  - Loyalty Management
---

# Unified Executions (POST)

Evaluate promotions for a cart and process loyalty transaction journals in a single request.

Use POST to process unified loyalty execution with cart details and run settings. When `isSimulation` is `true`, the API returns simulation results without creating records. The response uses the same output representation as transaction journal execution.

## Resource


```nolang
/connect/loyalty/unified-executions
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/loyalty/unified-executions
```

## Available Version

68.0

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`rule​LibraryApiName`|String|API name of an active rule library that's used to evaluate promotions and execute loyalty processing. If omitted, the API uses the active rule library.|Optional|68.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "cart": {
    "cartDetails": [
      {
        "loyaltyProgramId": "0lpxx000000003FAAQ",
        "journalTypeId": "0lExx000000004rEAA",
        "loyaltyProgramMemberId": "0lMxx000000001dEAA",
        "activityStartDate": "2026-07-14T12:45:19Z",
        "activityDate": "2026-07-14T12:45:19Z",
        "currencyISOCode": "USD",
        "transactionAmount": "499",
        "cartLineDetails": [
          {
            "cartLineProductId": "01txx0000006i44AAA",
            "cartLineProductCode": "Burger123",
            "cartLineProductStockKeepingUnit": "AnySKU",
            "cartLineItemQuantity": 2,
            "cartLineItemAmount": 99
          },
          {
            "cartLineProduct": "Coke",
            "cartLineProductStockKeepingUnit": "AnySKU",
            "cartLineItemQuantity": 10,
            "cartLineItemAmount": 400
          }
        ]
      }
    ]
  },
  "runSetting": {
    "isSimulation": true
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cart`|Map|Cart payload that contains a `cartDetails` array. Each cart detail includes loyalty program, member, journal type, activity date, currency, transaction amount, and cart line item fields used to evaluate promotions and execute loyalty processing. The cart must include at least one cart detail.|Required|68.0|
|`runSetting`|[Execution Details Input](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-execution-details-input.md)|Run settings for the unified execution, including whether to run in simulation mode.|Optional|68.0|

## Response Body for POST

[Loyalty Engine Realtime](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-loyalty-engine-realtime-output.md)

