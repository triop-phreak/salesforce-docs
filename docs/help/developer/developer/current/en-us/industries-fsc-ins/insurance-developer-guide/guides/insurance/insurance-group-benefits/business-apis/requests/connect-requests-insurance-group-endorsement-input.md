---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c80c08ef381b1498a8ab13b403a6877591f1e8cee13a1d233c8ba6e52baee20
title: Insurance Group Endorsement Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-endorsement-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-endorsement-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f431508125a8ba5f921f1ae1db9232fb17f99a4339ca1c5c7c08bbe483e91d16
products:
  - Insurance
---

# Insurance Group Endorsement Input

Input representation of the optional flow and repricing settings that are used to apply mid-term contract adjustments to member policies in a group census.

## JSON Example


```nolang
{
  "flowName": "ind_ins_grpben__ApplyCntrAdjMbrPlcy",
  "shouldReprice": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of the flow to run to update member policies. The default value is the API name of the Apply Contract Adjustments to Member Policies flow: `ind_ins_grpben__ApplyCntrAdjMbrPlcy`.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the API uses the premiums from the existing Group Census Member Plan records instead of recalculating them. The default value is `true`.|Optional|68.0|

