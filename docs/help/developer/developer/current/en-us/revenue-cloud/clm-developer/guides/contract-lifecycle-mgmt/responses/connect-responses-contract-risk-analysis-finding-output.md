---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97e0ec33cd48562364656a94a9e07cd612d7346c5b322ca57c115bfad90774c1
title: Contract Risk Analysis Finding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-contract-risk-analysis-finding-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-contract-risk-analysis-finding-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5c5031655722aeea7c86dd9e034d5694d0437fe482871963c950e446f2a08d5
products:
  - Salesforce Contracts
---

# Contract Risk Analysis Finding

Output representation of the risk analysis for a document element, capturing the identified risk, how the element compares to the playbook, and the recommended remediation.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actualText`|String|Actual clause text from the counterparty document.|Big, 68.0|68.0|
|`confidence​Reason`|String|Short explanation of why the confidence score was assigned.|Big, 68.0|68.0|
|`confidence​Score`|Double|Confidence in the risk determination.|Big, 68.0|68.0|
|`contract​Risk​Analysis​FindingId`|String|Unique ID of the contract risk analysis finding record.|Big, 68.0|68.0|
|`deviationSummary`|String|Brief description of what deviated and why it matters.|Big, 68.0|68.0|
|`explanation`|String|Detailed reasoning for the risk determination, written in plain language for non-legal reviewers.|Big, 68.0|68.0|
|`fallbackText`|String|Playbook's acceptable alternate language.|Big, 68.0|68.0|
|`matchType`|String|How the element's actual text compares to the playbook standard. Valid values are `Preferred`, `Fallback`, `NonStandard`, `Missing`, or `NotDetected`.|Big, 68.0|68.0|
|`preferredText`|String|Playbook's preferred clause language for this element type.|Big, 68.0|68.0|
|`redline​Suggestion`|String|Alternative language that the reviewer can apply directly to the document to remediate the identified risk.|Big, 68.0|68.0|
|`riskScore`|Double|Risk score from 0 through 100. Higher values indicate greater risk exposure.|Big, 68.0|68.0|
|`severity`|String|Risk severity classification for this finding. Valid values are `Low`, `Medium`, `High`, or `Critical`.|Big, 68.0|68.0|
|`status`|String|Current review status of this finding, set by the reviewer. Valid values are `Pending`, `InReview`, `RedlineApplied`, or `RiskAccepted`.|Big, 68.0|68.0|

## JSON Example


```nolang
{
  "contractRiskAnalysisFindingId": "1dwRM0000001AAA",
  "severity": "Critical",
  "riskScore": 95.0,
  "confidenceScore": 0.97,
  "matchType": "NonStandard",
  "actualText": "Liability of either party shall not exceed one hundred thousand dollars ($100,000).",
  "status": "Pending"
}
```

