---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b92bd9dfcab3b5ed323dc91a0378e96c69b40f48f4beba2f5be6ee4010c2fc1
title: Insurance Group Renewal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-renewal-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-renewal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5b3ff4751b3f178ce7b25d63c81bb997cd4be579701346a7de8a45ae7cd9aab
products:
  - Insurance
---

# Insurance Group Renewal Input

Input representation of the optional flow and repricing settings used to renew member policies for a group census.

## JSON Example


```nolang
{
  "flowName": "RenewMemberPolicies",
  "shouldReprice": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of the flow to use for member-policy renewal. If not specified, the default RenewMemberPolicies flow is used.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the API uses the premiums from the existing Group Census Member Plan records instead of recalculating them. The default value is `true`.|Optional|68.0|

