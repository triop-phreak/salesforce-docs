---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6985a334dd007cbad3f2a9bbe3c6eeb182bfcded68039bf8ab50d7a7c0a826be
title: Verify Policy Coverage Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-verify-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-verify-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 893ffe8511744596304427defd7e4da1c0b35912a311fccc1134725044eb1431
products:
  - Insurance
---

# Verify Policy Coverage Action

Verify whether a policy coverage is applicable for a specified loss date under an insurance policy, so that only eligible coverages are processed for claims.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/verifyPolicyCoverage`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`verifyPolicyCoverageInputRep`|Apex-defined|Required. An Apex [ConnectApi.VerifyPolicyCoverageInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-verify-policy-coverage-input-re.md) record that contains the details of a policy coverage whose applicability on a specified loss date under an insurance policy must be verified.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`verifyPolicyCoverageOutputRep`|Apex-defined|An Apex [ConnectApi.VerifyPolicyCoverageOutputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-verify-policy-coverage-output-re.md) record that contains the details of a policy coverage whose applicability on a specified loss date under an insurance policy is verified.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "verifyPolicyCoverageInputRep": {
        "coverageId": "1pcS70000004oVfIAI",
        "insuredAssetOrParticipantId": "0kaxx000000001dEAA",
        "lossDate": "2025-08-15",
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
    "actionName": "verifyPolicyCoverage",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "verifyPolicyCoverageOutputRep": {
        "errors": [],
        "isSuccess": true
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

