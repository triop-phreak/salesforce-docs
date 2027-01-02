---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597a1462b010f1405c50fb4ed1dc4c80577e79fd0db84c1bcf499d8401548dcf
title: Promotion Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-promotion-inpu.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a77d30d3e2a5ee14f684857d95b03ddc49e156a0df89fd14ca90cfd2128b314a
products:
  - Marketing
---

# Promotion Input

Input representation details of a promotion.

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
        "name":"NTO"
      },
      "additionalFieldValues": {
          "attributes": {
              "isUnifiedPromotion__c": true
          }  
      },
      "promotionEligibility":{
          "productCatalog": {
              "id":"0ZSxx000000001dGAA"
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
          "eligibleCustomerEvents":{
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
      "promotionLimits":{
          "perLineItemLimit": 10,
          "pointsPerCustomerLimit": 5,
          "vouchersPerCustomerLimit": 5,
          "perCartLimit": 5,
          "usePerCustomerLimit" : 5,
          "totalUseLimit" : 25,
          "pointsLimit": 1000,
          "vouchersLimit": 100,
          "liabilityLimit": 10000,
          "loyaltyProgramCurrency": {
              "id":"0lcxx0000000001AAA"
          }
      }
  },
  "rules": [
        {
            "templateName": "BuyXToGetRewards",
            "ruleName": "123",
            "priority": 1,
            "eventConfiguration": [
                {
                    "allOf": [
                        {
                            "anyOf": {
                                "purchaseType": "Product",
                                "applicablePurchaseList": [
                                    {
                                        "name": "Veg Burger"
                                    }
                                ],
                                "purchaseCriteria": {
                                    "type": "Quantity",
                                    "value": 1
                                }
                            }
                        }
                    ]
                }
            ],
            "rewardConfiguration": [
                {
                    "type": "ProvideDiscount",
                    "rewardDetails": {
                        "discountValue": "100",
                        "discountType": "PercentageOff"
                    },
                    "targetAudience": {
                        "audienceType": "LoyaltyTierMembers",
                        "audienceDetails": {
                            "tierGroup": {
                                "name": "Default"
                            },
                            "tier": {
                                "name": "Silver"
                            }
                        }
                    }
                },
                {
                    "type": "IssueVoucher",
                    "rewardDetails": {
                        "voucherDefinition": {
                        "name": "GET 10% OFF"
                        },
                        "voucherExpirationDate": "2020-10-10"
                    },
                    "targetAudience": {
                        "audienceType": "AllLoyaltyMembers"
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
|`promotionDetails`|[Unified Promotions Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-unified-promotions-input.md)[]|Configuration of the promotion|Required|64.0|
|`rules`|[Unified Promotion Template Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-unified-promotion-template-input.md)[]|List of rules that are configured for a promotion.|Required|64.0|

