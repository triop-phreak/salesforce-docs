---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3330bcb7a2f6f4fea1b51efffbf86921ed5af06e31a193d10c19253ca101098
title: Unified Promotion Template Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-unified-promotion-template-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-unified-promotion-template-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc99ce36584d19f769023666ae4a724b1672eba295217ac85b29d92524b02a85
products:
  - Marketing
---

# Unified Promotion Template Input

Input representation of the unified promotion template.

## JSON example for POST and PUT


```nolang
{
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
|`event​Configuration`|Map\<String, Object>[]|List of criteria that decides when customers are eligible for the rewards of the promotion rule.|Required|60.0|
|`journalSubType`|String|ID of the journal sub type.|Required when journalType is used|60.0|
|`journalSub​TypeName`|String|Name of the journal sub type.|Required when journalType is used|64.0|
|`journalType`|String|Name of the journal sub type.|Required for loyalty accrual or redemption templates|60.0|
|`priority`|Integer|Priority number of the rule in the promotion.|Required|60.0|
|`promotionLimit`|Integer|Milestone limit of the promotion.|Optional|63.0|
|`reward​Configuration`|Map\<String, Object>[]|List of rewards that members get when their activity meets the rule's eligibility criteria.|Required|60.0|
|`ruleName`|String|Name of the promotion rule.|Required|60.0|
|`templateName`|String|Name of the promotion template used in a promotion rule.|Required|60.0|

