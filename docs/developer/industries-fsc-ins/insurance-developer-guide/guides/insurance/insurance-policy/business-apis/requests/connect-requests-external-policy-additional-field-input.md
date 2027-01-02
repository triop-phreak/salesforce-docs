---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 327aa95f8a8798877daf686786983662a6e79966d1793f4c05ce9ad8a5f72e68
title: External Policy Additional Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-additional-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-additional-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e2d07742101f9c467b1d423a4e685cc51ece356061f092fa85479b16e73526b
products:
  - Insurance
---

# External Policy Additional Field Input

Input representation of an additional standard or custom field value for a policy, asset, participant, or coverage when importing an external insurance policy.

## JSON Example


```nolang
{
  "fieldApiName": "PolicyName",
  "value": "AutoSilver Full-Hierarchy Demo"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldApiName`|String|API name of the standard or custom field to set on the target record.|Required|68.0|
|`value`|String|Value to set for the field.|Required|68.0|

