---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 523d1e66be454946a1e6d9600f91a6fbfe953403a2e9ad686ce4559a62f22b6d
title: Promotion Details (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-unified-promotion-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-unified-promotion-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1f543b0ae00c54eab18e8c9e9cf73d8d41e4e13b5a00e82f6362d42c105f021
products:
  - Marketing
---

# Promotion Details (GET, PUT)

Retrieve the details of a promotion. Update a promotion record.

**note:** To update an existing promotion, you must first deactivate the promotion in the org.

## Resource


```nolang
/global-promotions-management/promotions/PROMOTION_ID
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotions/PROMOTION_ID
```

## Available Version

60.0

## HTTP Methods

GET, PUT

## Request Body for PUT

**Root XML Tag**

`unifiedPromotionsInputRepresentation`

**JSON Example for POST and PUT**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​FieldValues`|Map\<String, String>|Custom, and additional field values that provide more details about the promotion.|Optional|60.0|
|`businessUnit`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-name-and-id-input.md) []|ID or name of the Marketing Cloud business unit associated with the promotion. To specify a business unit, you must have the Marketing Cloud license.|Optional|60.0|
|`currency​IsoCode`|String|ISO code of the active currency associated with the promotion. Before specifying the currency ISO code, make sure that your org supports multiple currencies.|Optional|60.0|
|`description`|String|Description of the promotion.|Optional|60.0|
|`displayName`|String|Display name of the promotion.|Optional|60.0|
|`endDateTime`|String|Date and time until which the promotion can be applied for customers.|Optional|60.0|
|`isAutomatic`|Boolean|Indicates whether the promotion is automatically applied for eligible carts (true) or not (false).|Optional|63.0|
|`isEmail​Activated`|Boolean|Indicates whether the promotion's email is activated (`true`) or not (`false`). If set to true, an email template is created for the promotion's email in the org. The default value is `false`.|Optional|Small, 60.0|
|`loyaltyProgram`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-name-and-id-input.md) []|ID or name of the active loyalty program the promotion applies to. You can’t change the loyalty program of an existing promotion.|Optional|60.0|
|`name`|String|Unique name of the promotion.|Required|60.0|
|`objective`|String|Objective of the promotion.|Optional|60.0|
|`priority​Number`|Integer|Number that determines the priority of the promotion in a list of eligible promotions. Priority number must be greater than zero.|Optional|60.0|
|`promotionCode`|String|Unique code of the promotion.|Optional|60.0|
|`promotion​Eligibility`|[Promotion Eligibility Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-promotion-eligibility-input.md)|Eligibility criteria of the promotion.|Optional|60.0|
|`promotionLimits`|[Promotion Limit Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-promotion-limit-input.md)|Limits of the promotion, including the number of times the promotion can be applied for customers. A promotion limit must be greater than zero.|Optional|60.0|
|`ruleLibrary`|String|Rule library associated with the promotion.|Optional|62.0|
|`startDateTime`|String|Date and time from which the promotion can be applied for customers.|Required|60.0|
|`termsAndConditions`|String|Terms and conditions which are applied to the promotion.|Optional|63.0|

