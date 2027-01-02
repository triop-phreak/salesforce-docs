---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e98836d0ca80272135eb0b9d82e87e2a6c444461ad1cf84823b225cfc5182ad
title: Unified Promotions Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-unified-promotions-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-unified-promotions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be55d64876e7294eb048f346641a8d9772df3b2a3b3e4ce4d48c27a7b32dd1d6
products:
  - Marketing
---

# Unified Promotions Input

Input representation of the promotion configuration to be created, or updated.

**note:** Before updating an existing promotion, get all the existing details of the promotion using the [GET](https://developer.salesforce.com/docs/marketing/real-time-offer-management/resources/connect-resources-unified-promotion-details.md) operation. To update an existing promotion using the PUT method, you must include all the existing field values of the promotion in the payload along with the new fields, or the fields to be updated.

## Root XML tag

`unifiedPromotionsInputRepresentation`

## JSON example for POST and PUT


```nolang
{
  "promotionDetails": {
    "name": "Sample Promotion 6",
    "displayName": "Sample Promotion",
    "priorityNumber": 1,
    "description": "Sample promotion description",
    "promotionCode": "XYZ",
    "startDateTime": "2023-06-30T00:00:00.000Z",
    "endDateTime": "2023-12-30T00:00:00.000Z",
    "objective": "To increase sales",
    "isAutomatic": true,
    "loyaltyProgram": {
      "name": "NTO"
    },
    "additionalFieldValues": {
      "attributes": {
        "isUnifiedPromotion__c": true
      }
    },
    "promotionEligibility": {
      "productCatalog": {
        "id": "0ZSxx000000001dGAA"
      },
      "eligibleProductCategories": [
        {
          "id": "0ZGxx0000000001GAA"
        }
      ],
      "eligibleProducts": [
        {
          "name": "someProduct"
        }
      ],
      "eligibleChannels": [
        {
          "channelType": "***",
          "channel": {
            "id": "***",
            "name": "***"
          },
          "store": {
            "id": "***",
            "name": "***"
          },
          "retailLocationGroup": {
            "name": "***"
          }
        }
      ],
      "eligibleCampaign": {
        "name": "***"
      },
      "eligibleSegments": [
        {
          "name": "someSegment"
        }
      ],
      "eligibleCustomerEvents": {
        "event": "MemberBirthday",
        "eventPeriodUnit": ""
      },
      "eligibleEnrollmentPeriod": {
        "isEnrollmentRequired": true,
        "enrollmentStartDate": "",
        "enrollmentEndDate": ""
      },
      "eligibleLoyaltyPartnerProducts": [
        {
          "name": "",
          "id": ""
        }
      ],
      "eligibleLoyaltyTiers": [
        {
          "tierGroup": {
            "name": "",
            "id": ""
          },
          "tier": {
            "name": "",
            "id": ""
          }
        }
      ],
      "eligibleCoupons": [
        {
          "couponCode": "",
          "status": "",
          "description": "",
          "startDateTime": "",
          "endDateTime": "",
          "redemptionLimitOverall": "",
          "redemptionLimitPerCustomer": ""
        }
      ]
    },
    "promotionLimits": {
      "perLineItemLimit": 10,
      "pointsPerCustomerLimit": 5,
      "vouchersPerCustomerLimit": 5,
      "perCartLimit": 5,
      "usePerCustomerLimit": 5,
      "totalUseLimit": 25,
      "pointsLimit": 1000,
      "vouchersLimit": 100,
      "liabilityLimit": 10000,
      "loyaltyProgramCurrency": {
        "id": "0lcxx0000000001AAA"
      }
    }
  }
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​FieldValues`|Map\<String, String>|Custom, and additional field values that provide more details about the promotion.|Optional|60.0|
|`businessUnit`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the Marketing Cloud business unit associated with the promotion. To specify a business unit, you must have the Marketing Cloud license.|Optional|60.0|
|`currency​IsoCode`|String|ISO code of the active currency associated with the promotion. Before specifying the currency ISO code, make sure that your org supports multiple currencies.|Optional|60.0|
|`description`|String|Description of the promotion.|Optional|60.0|
|`displayName`|String|Display name of the promotion.|Optional|60.0|
|`endDateTime`|String|Date and time until which the promotion can be applied for customers.|Optional|60.0|
|`isAutomatic`|Boolean|Indicates whether the promotion is automatically applied for eligible carts (true) or not (false).|Optional|63.0|
|`isEmail​Activated`|Boolean|Indicates whether the promotion's email is activated (`true`) or not (`false`). If set to true, an email template is created for the promotion's email in the org. The default value is `false`.|Optional|Small, 60.0|
|`loyaltyProgram`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the active loyalty program the promotion applies to. You can’t change the loyalty program of an existing promotion.|Optional|60.0|
|`name`|String|Unique name of the promotion.|Required|60.0|
|`objective`|String|Objective of the promotion.|Optional|60.0|
|`priority​Number`|Integer|Number that determines the priority of the promotion in a list of eligible promotions. Priority number must be greater than zero.|Optional|60.0|
|`promotionCode`|String|Unique code of the promotion.|Optional|60.0|
|`promotion​Eligibility`|[Promotion Eligibility Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-eligibility-input.md)|Eligibility criteria of the promotion.|Optional|60.0|
|`promotionLimits`|[Promotion Limit Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-limit-input.md)|Limits of the promotion, including the number of times the promotion can be applied for customers. A promotion limit must be greater than zero.|Optional|60.0|
|`ruleLibrary`|String|Rule library associated with the promotion.|Optional|62.0|
|`startDateTime`|String|Date and time from which the promotion can be applied for customers.|Required|60.0|
|`termsAndConditions`|String|Terms and conditions which are applied to the promotion.|Optional|63.0|

