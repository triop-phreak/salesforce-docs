---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc598ab16f56cedeaf05a20d0c361e2cbfe72f13e5f2173910eb3c1350223d7
title: Update Claim Coverage Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-update-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-update-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdbb2ad4d90985113388cd0c2a507f3f54d6f9b4d0b92b1b57b6c682b0446973
products:
  - Insurance
---

# Update Claim Coverage Action

Update a claim coverage.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/updateClaimCoverage`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`updateClaimCoverageInputRep`|Apex-defined|Required. An Apex [ConnectApi.UpdateClaimCoverageInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-update-claim-coverage-input-re.md) record that contains the details of the claim coverage to be updated.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`coverageId`|string|ID of the claim coverage that's updated.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "updateClaimCoverageInputRep": {
        "claimId": "0Z1S70000004oVfIAI",
        "coverageId": "1ccS70000004oVfIAI",
        "expenseReserveAmount": 500,
        "lossReserveAmount": 2000,
        "additionalFields": {
          "Status": "Approved"
        }
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "updateClaimCoverage",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "coverageId": "1ccS70000004oVfIAI"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

