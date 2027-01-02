---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c56205b897af09481308a7dfa94811adf35980cbf5914838251697563eb5c9be
title: Loyalty Engine Realtime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-engine-realtime-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-engine-realtime-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c96dca66a1bf9f622da3d183f73ac05ed3dcba9727d8dbfc3644c39f65af4f2b
products:
  - Loyalty Management
---

# Loyalty Engine Realtime

Output representation of the loyalty program process result.

## JSON example


```nolang
{
   "message":null,
   "processResult":{
      "memberPointsBalance":[
         {
            "memberCurrencies":[
               {
                  "currencyName":"Tier Coins",
                  "currencyType":"Qualifying",
                  "escrowPointsBalance":0.0,
                  "pointsBalance":350.0
               },
               {
                  "currencyName":"Coins",
                  "currencyType":"NonQualifying",
                  "escrowPointsBalance":0.0,
                  "pointsBalance":300.0
               }
            ],
            "memberShipNumber":"M5"
         }
      ],
      "transactionJournalResult":[
         {
            "badgesAssigned":[
               {
                  "badgeValidityEndDate":"2023-12-15",
                  "loyaltyProgramBadgeName":"Gen AI Badge",
                  "memberBadgeStatus":"1",
                  "reason":"Test"
               }
            ],
            "changeInMemberPoints":[
               {
                  "changeInMemberCurrencies":[
                     {
                        "changeInPointsBalance":100.0,
                        "currencyName":"Coins",
                        "currencyType":"NonQualifying",
                        "promotionId":"0c8RM0000004FiX"
                     }
                  ],
                  "memberShipNumber":"M5"
               }
            ],
            "gamesAssigned":[
               {
                  "gameDefinitionName":"3PRRM0000004C98",
                  "gameExpirationDate":"2023-12-28T00:00:00.000Z",
                  "reason":"Test"
               }
            ],
            "id":"0lVRM0000002qnB2AQ",
            "voucherResult":{
               "vouchersIssued":[
                  {
                     "discountPercent":10,
                     "effectiveDate":"2023-11-29",
                     "expirationDate":"2023-12-15",
                     "promotionId":"0c8RM0000004FiX",
                     "voucherDefinitionName":"10% Discount Voucher"
                  }
               ]
            }
         }
      ]
   },
   "programName":"NTO",
   "simulationResults":null,
   "status":true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|A message providing additional context about the request result.|Small, 54.0|54.0|
|`processResult`|[Process Result](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-process-result.md)|Details of each transaction journal in a request, and also the member points balance that is the currency-wise balances after all the transaction journals are processed. The process result collection is empty when the simulation is run.|Small, 54.0|54.0|
|`programName`|String|Name of the loyalty program.|Small, 55.0|55.0|
|`simulationResults`|[Transaction Journal Map Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal-map-output.md)|Simulation result that details how the loyalty program process rules can process a transaction journal. The simulation result collection is empty when the loyalty program process is run.|Small, 55.0|55.0|
|`status`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|Small, 54.0|54.0|

**important:** The response contains only the details of the points, badges, games, and vouchers that are provided by the loyalty program process rules executed for the member's order. The response doesn't contain the details of the rewards provided by the flows or the subprocesses that the loyalty program process rules execute.

