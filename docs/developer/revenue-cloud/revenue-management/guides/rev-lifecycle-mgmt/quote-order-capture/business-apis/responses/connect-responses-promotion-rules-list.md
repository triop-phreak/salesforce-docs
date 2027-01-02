---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e93545e22db5a1792f8de48fca0ee6e7fa429aa2ddb28a49531b513ba8aa62
title: Promotion Rules List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-promotion-rules-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-rules-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4409e83f51a78c3c2502c052e87b314bb818021d0d1be12f513815be648f8485
products:
  - Revenue Cloud
---

# Promotion Rules List

Output representation of the details of the rules of an eligible promotion.

## JSON Example


```nolang
{
  "promotionEligibleRules": [
    {
      "ruleName": "Rule001",
      "rulePriority": 1,
      "ruleRewards": [
        {
          "rewardDetails": {
            "discountLevel": "Line",
            "discountProduct": "Printer Paper",
            "discountType": "AmountOff",
            "discountValue": "2.0",
            "discountAppliedAt": "LineItem"
          },
          "rewardType": "ProvideDiscount"
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ruleName`|String|Rule name in the promotion which is eligible for rewards.|Big, 66.0|66.0|
|`rulePriority`|Integer|Rule priority in the promotion which is eligible for rewards.|Big, 66.0|66.0|
|`ruleRewards`|[Promotion Reward Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-reward-details.md)[]|Rewards associated with the eligible rule.|Big, 66.0|66.0|

