---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 675a2dd7de41fb2adfd239f88dbc8fa74ba017b7d7250cfa52e471bca81cd2f2
title: ConnectApi.GetInsPlcyCurrStndInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-get-ins-plcy-curr-stnd-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-get-ins-plcy-curr-stnd-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0332a7029b22e2efda63cb3f216618c53a1fc1c571ba96eec979ee2e83a7a44b
products:
  - Insurance
---

# ConnectApi.GetInsPlcyCurrStndInputRep

An Apex ConnectApi.GetInsPlcyLmtCurrStndInputRep record that contains the details needed to retrieve the consumed and available limits for the policy or claim.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`claimCoverageId`|String|ID of the claim coverage record.|Optional|65.0|
|`claimId`|String|ID of the claim for which you want to get the current standings.|Required to get the standings for a claim.|65.0|
|`options`|[`ConnectApi.IPLStandingCalcOptions`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-i-p-l-standing-calc-option.md)|Options to include pending values and filter coverage.|Optional|65.0|
|`policyAssetId`|String|ID of the insurance policy asset.|Optional|65.0|
|`policyCoverageId`|String|ID of the policy coverage record.|Optional|65.0|
|`policyId`|String|ID of the insurance policy for which you want to get the current standings.|Required to get the standings for a policy.|65.0|
|`policyParticipantId`|String|ID of the policy participant.|Optional|65.0|

