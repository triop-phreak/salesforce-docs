---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3688c19d0c3c3cf83301a3643a6a04f0d301a9b7966add0020ea5419349e654
title: External Policy Participant Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-participant-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-participant-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aae0926b9b10cb8f39e068a356eb1d57b273a463e50bc1f7de602a2c2f9fd3c8
products:
  - Insurance
---

# External Policy Participant Input

Input representation of a participant node for an external insurance policy.

## JSON Example


```nolang
{
  "instanceKey": "p-1",
  "parentInstanceKey": "a-1",
  "participantName": "Primary Insured",
  "role": "Insured"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[External Policy Additional Field Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-additional-field-input.md)[]|Additional standard or custom field values for the insurance policy participant record.|Optional|68.0|
|`attributes`|[External Policy Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-attribute-input.md)[]|List of attributes of the participant.|Optional|68.0|
|`instanceKey`|String|Unique key that identifies this participant within the request.|Required|68.0|
|`parentInstanceKey`|String|Instance key of the parent node. The participant is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`participantName`|String|Name of the participant.|Optional|68.0|
|`productCode`|String|Unique product code of this participant's child Product2 record.|Optional|68.0|
|`role`|String|Role of the participant on the policy, such as Insured or Beneficiary.|Optional|68.0|

