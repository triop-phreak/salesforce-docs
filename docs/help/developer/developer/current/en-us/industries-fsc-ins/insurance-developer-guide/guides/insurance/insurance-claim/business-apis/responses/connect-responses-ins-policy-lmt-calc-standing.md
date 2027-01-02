---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06bc86d133d097b39db8c5498577997e6c7bc049906332fbb2ed45b48eba116e
title: Insurance Policy Limit Current Standings Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-ins-policy-lmt-calc-standing.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-lmt-calc-standing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac55169eacb79dad7834306f832f36b819f9f3cec474e0a660b92f384c6c13f7
products:
  - Insurance
---

# Insurance Policy Limit Current Standings Response

Output representation for the current standings of the insurance policy limits.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errors": [],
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
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors for calculate standings.|Big, 65.0|65.0|
|`insPolicyLmt​CalcStanding​Nodes`|[Insurance Policy Limit Calculation Standing Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-lmt-calc-standing-node.md)[]|List of policy limit current standing nodes.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

