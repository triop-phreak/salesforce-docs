---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ff6da8d7890010b4a8f29389997cffd5a5054bfd2a6fa08c2418e4edb0c98db
title: Create Policy Limits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-create-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-create-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44e3a5822b7f81a4d32b5858debcb977fe55297d374c76bd17b858fc968136b2
products:
  - Insurance
---

# Create Policy Limits Action

Create insurance policy limit records for policy coverage and root attributes.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createPolicyLimits`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`createPolicyLimitsInputRep`|Apex-defined|Required. An Apex [ConnectApi.CreatePolicyLimitsInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-create-policy-limits-input-re.md) record that contains the details to create the policy limits.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`createPolicyLimitsOutputRep`|Apex-defined|An Apex `ConnectApi.CreatePolicyLimitsOutputRep` record that contains the IDs for the insurance policy limit records that are created.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "createPolicyLimitsInputRep": {
        "attributeScopes": [
          "Policy",
          "PolicyCoverage"
        ],
        "policyId": "0YTx0000000001qEAA"
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "createPolicyLimits",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "createPolicyLimitsOutputRep": {
        "policyLimitIds": [
          "1plS70000004q2kIAA"
        ]
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

