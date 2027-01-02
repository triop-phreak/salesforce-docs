---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ec7e06430ffd0c3f9d7068c49a0d03e7b695de069dc8d25d34031032d245bd
title: External Policy Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d0cd45c83dae953650951cb31478d685f9d1006112e83c974f433b0425b57bf
products:
  - Insurance
---

# External Policy Attribute Input

Input representation of an attribute value for a policy, asset, participant, or coverage when importing an external insurance policy.

## JSON Example


```nolang
{
  "apiName": "Limit",
  "value": "50000"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the attribute definition.|Required|68.0|
|`value`|Object|Value of the attribute.|Optional|68.0|

