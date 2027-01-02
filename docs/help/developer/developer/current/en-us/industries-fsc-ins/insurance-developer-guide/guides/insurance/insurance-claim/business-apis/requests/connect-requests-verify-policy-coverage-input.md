---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70ab470aa2b7a8fc7f6028e6524bf1d27df4ecc559378295e4773bce5d3c872c
title: Verify Policy Coverage Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-verify-policy-coverage-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-verify-policy-coverage-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7df940a32b48178671ad26005d006dbdb09706a888576f62dc760bed6d130020
products:
  - Insurance
---

# Verify Policy Coverage Input

Input representation of a policy coverage's applicability for a specified loss date under an insurance policy.

## JSON Example


```nolang
{
  "lossDate": "2025-09-13",
  "insuredAssetOrParticipantId": "0kaxx000000001dEAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`insuredAsset​Or​ParticipantId`|String|ID of the insured asset or participant that's related to the policy coverage.|Required|65.0|
|`lossDate`|String|Date on which the incident occurred.|Required|65.0|

