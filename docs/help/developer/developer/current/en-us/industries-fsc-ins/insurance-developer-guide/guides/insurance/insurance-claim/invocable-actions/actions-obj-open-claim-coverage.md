---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cd61d562ad05d4ad835aecc6bb80224ee4ff3713338f1de5f726734653ece84
title: Open Claim Coverage Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-open-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-open-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4473d2470288ff893669ada191ac992232b3a77136611af86a8b221163c0b3ab
products:
  - Insurance
---

# Open Claim Coverage Action

Open a claim coverage.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/openClaimCoverage`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`openClaimCoverageInputRep`|Apex-defined|Required. An Apex [ConnectApi.OpenClaimCoverageInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-open-claim-coverage-input-re.md) record that contains the details of the claim coverage to be opened.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`coverageId`|string|ID of the claim coverage that's opened.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "openClaimCoverageInputRep": {
        "claimParticipantId": "0kaxx000000001dEAA",
        "claimItemId": "0koxx000000001dEAA",
        "insurancePolicyAssetId": "02ixx0000004l5sAAA",
        "insurancePolicyCoverageId": "0cvxx000000AbCdEfG",
        "reserveProcessingMode": "Manual",
        "currencyIsoCode": "USD",
        "lossReserveAmount": 5000,
        "expenseReserveAmount": 750.5,
        "additionalFields": {
          "RequireInspection": true,
          "CoverageSubtype": "Collision-Standard"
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
    "actionName": "openClaimCoverage",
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

