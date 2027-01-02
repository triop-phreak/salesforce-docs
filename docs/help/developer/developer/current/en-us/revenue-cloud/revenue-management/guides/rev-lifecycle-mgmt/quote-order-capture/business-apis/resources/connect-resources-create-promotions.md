---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6716b7a8ec67dc0c6a3701bf64d39160a171c099ca10ec4973ee048ae01b7ba8
title: Create Promotions (GET, POST, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-create-promotions.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-create-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f16c18decdbf7bef3b081f10cd86b3c37871657fae327d568098b77c6d00772d
products:
  - Revenue Cloud
---

# Create Promotions (GET, POST, PUT)

Get rewards based on a product selling model template.

## Resource


```nolang
/global-promotions-management/promotions
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/global-promotions-management/promotions
```

## Available Version

66.0

## HTTP Methods

GET, POST, PUT

## Request and Response Body

This example shows a sample request to create a promotion.


```nolang
{
  "promotionDetails": {
    "additionalFieldValues": {
      "attributes": {}
    },
    "displayName": "10% off on Cisco Router",
    "isAutomatic": true,
    "isEmailActivated": false,
    "name": "10% off on Cisco Router",
    "promotionEligibility": {
      "eligibleCustomerEvents": {},
      "eligibleEnrollmentPeriod": {
        "isEnrollmentRequired": false
      },
      "eligibleProducts": [
        {
          "id": "01txx0000006igmAAA",
          "name": "Cisco Router",
          "productType": "SimpleProduct"
        }
      ]
    },
    "promotionLimits": {},
    "ruleLibrary": {
      "id": "9Qsxx0000004H76CAE",
      "name": "RLMSales"
    },
    "startDateTime": "2025-11-01T08:43:00.000Z"
  },
  "rules": [
    {
      "eventConfiguration": [],
      "journalSubType": null,
      "journalSubTypeName": null,
      "journalType": "Customer Purchase",
      "priority": 10,
      "rewardConfiguration": [
        {
          "scope": "SimpleProduct",
          "scopeDetails": [
            {
              "name": "Cisco Router",
              "id": "01txx0000006igmAAA"
            }
          ],
          "doNotDefineRewards": false,
          "rewardDetailsList": [
            {
              "productSellingModel": {
                "name": "Monthly",
                "id": "0jPxx0000000001EAA"
              },
              "discountType": "PercentageOff",
              "discountValue": 10,
              "termBasedRewards": {
                "psmTenure": {
                  "tenure": "SpecificTerm",
                  "operator": "Equals",
                  "value": 12
                },
                "rewardDuration": {
                  "tenure": "SpecificTerm",
                  "value": 3
                }
              }
            }
          ],
          "childProducts": [],
          "type": "PSMDiscount",
          "isPrimaryReward": false
        }
      ],
      "ruleName": "rule",
      "templateName": "GetRewardsBasedOnSellingModel"
    }
  ]
}
```

See [Promotions Creation API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_unified_promotions.htm) reference to get additional details of the request and response properties.

