---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80d383389d474475df5f261c191971b6e1d574e9babe788a66b2b94c37551b20
title: Policy Limit Tracking Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-ins-policy-limit-tracking-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-limit-tracking-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f716a673fd14d5a24034c2a341733a9c49ff6d1aec809438d414078e70ca53
products:
  - Insurance
---

# Policy Limit Tracking Details

Output representation for the insurance policy limit tracking details.

## JSON Example


```nolang
"insPolicyLimitTrackings": [
  {
    "policyLimitId": "0plxx0000000ABCDEF",
    "category": "Deductible",
    "scope": "PerMember",
    "postedAmount": 750.00,
    "postedValue": null,
    "calcInitialAmount": 500.00,
    "calcInitialValue": null,
    "remainingAmount": 750.00,
    "remainingValue": null,
    "totalUsedAmount": 1250.00,
    "totalUsedValue": null
  }
]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitName`|String|Name of the benefit that's associated with the policy limit tracking.|Big, 65.0|65.0|
|`calcInitial​Amount`|Double|Calculated amount that's used as the base value for tracking the policy attribute consumption.|Big, 65.0|65.0|
|`calcInitial​Value`|Integer|Count that's used as the base for tracking the policy attribute consumption.|Big, 65.0|65.0|
|`category`|String|Category of the associated attribute.|Big, 65.0|65.0|
|`policyLimit​Id`|String|ID of the insurance policy limit record.|Big, 65.0|65.0|
|`postedAmount`|Double|Amount that's requested by the claimant when submitting the loss.|Big, 65.0|65.0|
|`postedValue`|Integer|Count that's populated when submitting the loss.|Big, 65.0|65.0|
|`remaining​Amount`|Double|Remaining amount to carry forward for the next loss processing.|Big, 65.0|65.0|
|`remaining​Value`|Integer|Remaining value to carry forward for the next loss processing.|Big, 65.0|65.0|
|`scope`|String|Scope for tracking the associated attribute.|Big, 65.0|65.0|
|`totalUsed​Amount`|Double|Total amount that's used till date.|Big, 65.0|65.0|
|`totalUsed​Value`|Integer|Total value that's used till date.|Big, 65.0|65.0|

