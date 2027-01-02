---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07ebd2cb34c53d75675afd1618a64ee1f108c4c3a29392b6c9ef882fda7b8a40
title: Additional Fields Field Set Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-additional-fields-field-set-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-additional-fields-field-set-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 831d5e67334e73c1ee20b08a4195520a98a4a3106014b7df5f5aaa3eec6ed3aa
products:
  - Insurance
---

# Additional Fields Field Set Input

Input representation for the list of the field set IDs for asset, coverage, participant, and policy objects.

## JSON Example


```nolang
{
    "policyFieldSetId": "0IXxx0000004CYqGAM",
    "assetFieldSetId": "0IXxx0000004CaSGAU",
    "participantFieldSetId": "0IXxx0000004CdgGAE",
    "coverageFieldSetId": "0IXxx0000004Cc4GAE"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetField​SetId`|String|ID of the field set to get the fields that are associated with the asset object.|Optional|65.0|
|`coverageField​SetId`|String|ID of the field set to get the fields that are associated with the coverage object.|Optional|65.0|
|`participant​FieldSetId`|String|ID of the field set to get the fields that are associated with the participant object.|Optional|65.0|
|`policy​FieldSetId`|String|ID of the field set to get the fields that are associated with the policy object.|Optional|65.0|

