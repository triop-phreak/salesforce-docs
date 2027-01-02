---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9862108cbc2277443302743bfab9eb2954de75903817b75d8a2826ae004915f
title: Claims Submit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-claims-submit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-claims-submit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17e560a67661f6fa230ea4973a8648471f07dd274195dfc5e02b04b57b1b4571
products:
  - Public Sector
---

# Claims Submit Input

Use this input for submitting claims. For each claim, extracted document data is used to generate payment requests and payment request lines, and update the claim’s status to `Pending`.

## Root XML Tag

`<SubmitClaimsInput>`

## JSON Example


```nolang
{
"claimIds": ["<claimId-0>", "<claimId-1>"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`claimIds`|String[]|Claim IDs used to generate payment requests.|Required|68.0|

