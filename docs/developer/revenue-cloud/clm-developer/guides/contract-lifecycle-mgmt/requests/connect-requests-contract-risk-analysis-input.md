---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 152bffcbd2f362a8ab8396b0fcde76a07d30c9f8766fd4e25079786ad9f450c2
title: Contract Risk Analysis Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-contract-risk-analysis-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-contract-risk-analysis-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f3b274e39691ccf1d82c0555e416fcba03da00c77c5dbb5cca5f6cb6c6648d5
products:
  - Salesforce Contracts
---

# Contract Risk Analysis Input

Input representation to start a risk analysis for a contract document version.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documentPlaybook​VersionId`|String|ID of the playbook version to use for risk analysis standards and comparison.|Optional|68.0|

## JSON Example


```nolang
{
  "documentPlaybookVersionId" : "00OEE000003530L2AQ"
}
```

