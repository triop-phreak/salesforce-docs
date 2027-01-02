---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 226ddf5868c898a07d3d25baa060b728774997004e9409b35b6a61dd373a6530
title: Insurance Policy Reinstatement Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-policy-reinstatement-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-reinstatement-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2ae618e136e6808b64f03a8e5c5110a21b54b453921bae6e7c94f182ed334f3
products:
  - Insurance
---

# Insurance Policy Reinstatement Input

Send the reinstatement details to reinstate a canceled insurance policy, including the reinstatement date and any policy field overrides.

## JSON Example


```nolang
{
  "reinstatementDate": "2024-06-01",
  "insurancePolicy": {
    "policyName": "Reinstated Policy Name",
    "policyNumber": "POL-2024-001",
    "Custom_field": "value"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`insurancePolicy`|Object|JSON object that contains insurance policy fields to override in the reinstated policy. The keys must be API names and are case sensitive.|Optional|67.0|
|`reinstatementDate`|String|Date when the policy becomes effective. Use the format `YYYY-MM-DD`.|Required|67.0|

