---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfe61835ec7430f0f094660628a7b6cf153c4dfd5c07a840f05c41de0a595d29
title: Promotion Reward Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-promotion-reward-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-reward-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f8736669fcd00aa17b44582ef871641be8bafb39329ed23dad70acba3c8577
products:
  - Revenue Cloud
---

# Promotion Reward Details

Output representation of the details of the rewards of an eligible promotion rule.

## JSON Example


```nolang
{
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`rewardDetails`|Map\<String, Object>|Details of the reward offered by the promotion rule.|Big, 66.0|66.0|
|`rewardType`|String|Reward type of the promotion. Valid values are `AssignBadge`, `AssignGame`, `CreditFixedPoints`, `CreditMultiplierPoints`, `GiveFreeProduct`, `IssueVoucher`, or `ProvideDiscount`.|Big, 66.0|66.0|

