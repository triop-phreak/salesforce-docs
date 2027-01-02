---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aa0cd1cc7766451542be3a8d6f1a8016f31302b2308c590ba6e6efb04477ee0
title: Insurance Policy Limit Current Standings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-ins-policy-lmt-current-standings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-policy-lmt-current-standings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 484c4d2a1e989d56d2d888bf4fb7b7383001817a5a1bd01ef5aaefc95e523961
products:
  - Insurance
---

# Insurance Policy Limit Current Standings Input

Input representation for the current standings of the insurance policy limits.

## JSON Example

This example queries for standings at the entire policy level, using the `viewOption` parameter to get a summary, including pending amounts.


```nolang
{
  "policyId": "01t000000000000001",
  "claimId": null,
  "claimCoverageId": null,
  "policyParticipantId": null,
  "policyAssetId": null,
  "policyCoverageId": null,
  "trackingDate": "2025-10-19",
  "options": {
    "viewOption": "showAllPolicyCoverages",
    "shouldIncludePendingAmount": true
  }
}
```

This example gets the specific limits that are impacted by a single claim, excluding pending amounts.


```nolang
{
  "policyId": null,
  "claimId": "01t000000000000001",
  "claimCoverageId": null,
  "policyParticipantId": null,
  "policyAssetId": null,
  "policyCoverageId": null,
  "trackingDate": "2025-10-19",
  "options": {
    "viewOption": "showOpenClaimPolicyCoverages",
    "shouldIncludePendingAmount": false
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`claimCoverageId`|String|ID of the claim coverage record.|Optional|65.0|
|`claimId`|String|ID of the claim.|Required to get the standings for a claim|65.0|
|`options`|[Limit Standing Option Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-limit-standing-option-input.md)|Options for the calculation.|Optional|65.0|
|`policyAssetId`|String|ID of the policy asset.|Optional|65.0|
|`policy​CoverageId`|String|ID of the policy coverage record.|Optional|65.0|
|`policyId`|String|ID of the insurance policy.|Required to get the standings for a policy|65.0|
|`policy​ParticipantId`|String|ID of the policy participant.|Optional|65.0|
|`trackingDate`|Date|Date on which the standing is calculated.<br/>The default value is the current system date.|Optional|66.0|

