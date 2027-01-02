---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64acd5434c249d6583df32a22ef009a46488d0e3fb99bdb8089c538be88aff82
title: Unified Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-unified-promotions-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-unified-promotions-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ef70d384e587f4c2906e970ff3fef4bc07c5748dc0af8ee6b08d9ad3a6ba36f
products:
  - Marketing
---

# Unified Promotions

Output representation of the promotion details.

## JSON example


```nolang
{
   "additionalFieldValues":{
      "attributes":{
         "isUnifiedPromotion__c":"true"
      }
   },
   "description":"Buy 2 Get 1 free",
   "displayName":"Sample Promotion",
   "endDateTime":"2023-12-30T00:00:00.000Z",
   "id":"0c8SB0000000rCPYAY",
   "loyaltyProgram":{
      "id":"0lpSB00000001If",
      "name":"Program-001"
   },
   "name":"Free Beverage",
   "objective":"To increase sales",
   "priorityNumber":1,
   "promotionEligibility":{
      "eligibleChannels":[
         {
            "channelType":"Offline",
            "retailLocationGroup":{
               "id":"0Y2SB000000004r",
               "name":"test"
            },
            "store":{
               "id":"0YQSB000000006T",
               "name":"test Store"
            }
         }
      ],
      "eligibleCustomerEvents":{
         "event":"MemberBirthday",
         "eventPeriodUnit":"Date"
      },
      "eligibleEnrollmentPeriod":{
         "enrollmentEndDate":"2023-12-30T00:00:00.000Z",
         "enrollmentStartDate":"2023-06-30T00:00:00.000Z",
         "isEnrollmentRequired":true
      },
      "eligibleLoyaltyTiers":[
         {
            "tier":{
               "id":"0lgSB00000000srYAA",
               "name":"Silver"
            },
            "tierGroup":{
               "id":"0ltSB00000000T3YAI",
               "name":"Group-001"
            }
         }
      ],
      "eligibleProductCategories":[
         {
            "id":"0ZGSB0000002td7",
            "name":"Beverages"
         }
      ],
      "eligibleProducts":[
         {
            "id":"01tSB0000008Lth",
            "name":"Coke"
         }
      ]
   },
   "promotionLimits":{
      "liabilityLimit":10000,
      "loyaltyProgramCurrency":{
         "id":"NQP",
         "name":"0lcSB00000001Tx"
      },
      "perCartLimit":5,
      "perLineItemLimit":10,
      "pointsPerCustomerLimit":5,
      "usePerCustomerLimit":5,
      "vouchersLimit":100,
      "vouchersPerCustomerLimit":5
   },
   "startDateTime":"2023-06-30T00:00:00.000Z"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​FieldValues`|[Additional Attributes Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-additional-attributes-output.md)|Additional details of the promotion.|Small, 60.0|60.0|
|`businessUnit`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|ID or name of the Marketing Cloud business unit associated with the promotion.|Small, 60.0|60.0|
|`currencyIsoCode`|String|ISO code of the active currency associated with the promotion.|Small, 60.0|60.0|
|`description`|String|Description of the promotion.|Small, 60.0|60.0|
|`displayName`|String|Display name of the promotion.|Small, 60.0|60.0|
|`endDateTime`|String|Date and time until which the promotion can be applied for customers.|Small, 60.0|60.0|
|`id`|String|ID of the promotion.|Small, 60.0|60.0|
|`isAutomatic`|Boolean|Indicates whether the promotion is automatically applied for eligible carts (`true`) or not (`false`).|Small, 63.0|63.0|
|`isEmail​Activated`|Boolean|Indicates whether the promotion's email has been activated (`true`) or not (`false`).|Small, 60.0|Small, 60.0|
|`loyaltyProgram`|String|Loyalty program associated with the promotion.|Small, 60.0|60.0|
|`name`|String|Unique name of the promotion.|Small, 60.0|60.0|
|`objective`|String|Objective of the promotion.|Small, 60.0|60.0|
|`priorityNumber`|Integer|Number that determines the priority of the promotion in a list of eligible promotions.|Small, 60.0|60.0|
|`promotionCode`|String|Promotion code of the promotion.|Small, 60.0|60.0|
|`promotion​Eligibility`|[Promotion Eligibility Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligibility-output.md)|Eligibility criteria of the promotion.|Small, 60.0|60.0|
|`promotionLimits`|[Promotion Limit Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-limit-output.md)|Limits for the promotion.|Small, 60.0|60.0|
|`ruleLibrary`|String|Rule library associated with the promotion.|Small, 62.0|62.0|
|`startDateTime`|String|Start date and time of the promotion|Small, 60.0|60.0|
|`termsAnd​Conditions`|String|Terms and conditions which are applied to the promotion.|Small, 63.0|63.0|

