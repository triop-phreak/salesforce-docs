---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d7309535a93135aff550cf4ada33943dfb8d5a218a881910f33944e9060fc3b
title: Generate Policy Limits Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-create-policy-limits-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-create-policy-limits-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739fd733648333eccec6aaf0b3d5f98c46f38504b2735401b610a9c55ea7a3c3
products:
  - Insurance
---

# Generate Policy Limits Input

Input representation for creating insurance policy limit records.

## JSON Example


```nolang
{
  "attributeScopes": {
    "list": [
        "Policy",
        "PolicyCoverage"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeScopes`|String[]|Attribute scopes for which the policy limit records must be created. Valid values are Policy, PolicyCoverage, Claim, ClaimCoverage.|Optional|65.0|

