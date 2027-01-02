---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d7e54c20aeb4e7d22a5f725969e8743bebe67cc3842bd9c827083d01f833454
title: Unified Execution Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-unified-execution-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-unified-execution-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2acfd5dbbb75abec5f289a6bb0868c9c6f909658b39d42a14a8caef11f530077
products:
  - Loyalty Management
---

# Unified Execution Input

Cart payload and run settings that's used to evaluate promotions and process loyalty transaction journals in a single request.

## JSON example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cart`|Map|Cart payload that contains a `cartDetails` array. Each cart detail includes loyalty program, member, journal type, activity date, currency, transaction amount, and cart line item fields used to evaluate promotions and execute loyalty processing. The cart must include at least one cart detail.|Required|68.0|
|`runSetting`|[Execution Details Input](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-execution-details-input.md)|Run settings for the unified execution, including whether to run in simulation mode.|Optional|68.0|

