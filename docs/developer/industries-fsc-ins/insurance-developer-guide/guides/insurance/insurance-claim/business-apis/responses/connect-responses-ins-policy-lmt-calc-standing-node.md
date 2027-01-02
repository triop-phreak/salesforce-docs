---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23a5e1d8c64943aff8e1496e1ac91b212a0265cbf68c44da523a5fe72f8a4313
title: Insurance Policy Limit Calculation Standing Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-ins-policy-lmt-calc-standing-node.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-lmt-calc-standing-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 121302abd71ed6caa882727c46d2022fa66bb3ac444291a85fc4296c68451c72
products:
  - Insurance
---

# Insurance Policy Limit Calculation Standing Node

Output representation for an insurance policy limit standing calculation node.

## JSON Example


```nolang
{
  "insPolicyLmtCalcStandingNode": [
    {
      "applicableAction": [
        "PaymentAttempted"
      ],
      "category": "LimitCurrency",
      "claimCoverageId": "0cYSG000000UYlp2AG",
      "claimId": "500SG0000009HjJ2AU",
      "durationType": "PolicyTerm",
      "initialAmount": 1000,
      "initialValue": 0,
      "parentMappedScopeId": "0YTxx0000000253GAA",
      "pendingAmount": 500,
      "pendingValue": 0,
      "policyAssetId": "",
      "policyCoverageId": "0cYSG000000UYlq2AG",
      "parentPolicyCoverageId": "0YTxx00000000PpGAI",
      "policyLimitId": "1TDSG0000007HU84AM",
      "policyLimitStandingKey": "PolicyCoverage LimitCurrency",
      "policyParticipantId": "003SG0000005pIkJAI",
      "predictedRemainingAmount": 500,
      "predictedRemainingValue": 0,
      "scope": "PolicyCoverage",
      "remainingAmount": 1000,
      "remainingValue": 0,
      "totalUsedAmount": 0,
      "totalUsedValue": 0,
      "trackingStartDate": "2025-10-09",
      "trackingEndDate": "2025-12-19"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applicable​Actions`|String[]|List of actions that initiate attribute processing.|Big, 65.0|65.0|
|`category`|String|Category of the limit.|Big, 65.0|65.0|
|`claimCoverage​Id`|String|ID of the claim coverage record.|Big, 65.0|65.0|
|`claimId`|String|ID of the claim record.|Big, 65.0|65.0|
|`durationType`|String|Duration type over which attribute consumption is monitored.|Big, 65.0|65.0|
|`initialAmount`|Double|Configured amount.|Big, 65.0|65.0|
|`initialValue`|Integer|Configured value of the limit.|Big, 65.0|65.0|
|`itemType`|String|Type of the item.|Big, 65.0|65.0|
|`parentMapped​ScopeId`|String|ID of the parent product or coverage that this attribute applies to.|Big, 65.0|65.0|
|`parentPolicy​CoverageId`|String|ID of the parent policy coverage to which the specified policy coverage (`policyCoverageId`) belongs.|Big, 67.0|67.0|
|`pendingAmount`|Double|Total pending amount for open claims or unfinalized transactions, even if the amount exceeds the initial limit.|Big, 65.0|65.0|
|`pendingValue`|Integer|Value that's pending.|Big, 65.0|65.0|
|`policyAssetId`|String|ID of the related policy asset.|Big, 65.0|65.0|
|`policy​CoverageId`|String|ID of the policy coverage to get the applicable policy limit consumption details.|Big, 65.0|65.0|
|`policy​LimitId`|String|ID of the insurance policy limit record.|Big, 65.0|65.0|
|`policyLimit​StandingKey`|String|Unique identifier for the insurance policy limit standing.|Big, 65.0|65.0|
|`policy​ParticipantId`|String|ID of the policy participant.|Big, 65.0|65.0|
|`predictedRemainingAmount`|Double|Remaining amount after calculating the pending value.|Big, 65.0|65.0|
|`predicted​RemainingValue`|Integer|Remaining value after calculating the pending value.|Big, 65.0|65.0|
|`prodtAttr​MappedScopeId`|String|ID of the product or coverage that this attribute applies to.|Big, 65.0|65.0|
|`remaining​Amount`|Double|Remaining amount to carry forward.|Big, 65.0|65.0|
|`remaining​Value`|Integer|Remaining value to carry forward.|Big, 65.0|65.0|
|`scope`|String|Scope where the limit is applied, such as policy, claim, policy coverage.|Big, 65.0|65.0|
|`subCoverageName`|String|Name of the sub-coverage.|Big, 65.0|65.0|
|`totalUsed​Amount`|Double|Total amount that's used against this limit to date.<br/>It shows the actual total amount that's used, even if that amount exceeds the defined maximum limit.|Big, 65.0|65.0|
|`totalUsed​Value`|Integer|Total value that's used against this limit to date.|Big, 65.0|65.0|
|`trackingEndDate`|Date|End date of the duration period that’s used to calculate the current standing.|Big, 66.0|66.0|
|`trackingStartDate`|Date|Start date of the duration period that’s used to calculate the current standing.|Big, 66.0|66.0|

