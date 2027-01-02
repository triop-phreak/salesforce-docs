---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc916287c0fa2eb86bc802d18b0d0f4dbf3e39b151fcd2397cb5fd830e762806
title: Generate Group Census From Insurance Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-generate-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-generate-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2f75be85a105f013dd2efed9ff1c513aaf3c34258c6c5c14f2b623d19b12739
products:
  - Insurance
---

# Generate Group Census From Insurance Contract Action

Asynchronously generate a group census containing member and plan configuration from the active insurance policies associated with an insurance contract.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/generateCensus`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contractId`|string|Required. ID of the insurance contract whose details to use to generate group census.|
|`insGenerateCensusInputRep`|Apex-defined|Required. An Apex `ConnectApi.InsuranceGenerateCensusInputRepresentation` record that contains the policy details to generate the group census.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`insGenerateCensusRep`|Apex-defined|An Apex `ConnectApi.InsuranceGenerateCensusRepresentation` record that contains the request ID for the asynchronous process and the ID of the group census record that’s created.|

## Example

**POST**

This sample request is for the Generate Group Census From Insurance Contract action.


```nolang
{
  "inputs": [
    {
      "contractId": "800xx0000004C92AAE",
      "insGenerateCensusInputRep": {
        "censusName": "Acme Enrollment Census 2026",
        "censusType": "Enrollment",
        "policyEffectiveDate": "2026-01-01",
        "shouldGenerateCSV": true,
        "shouldIncludeMemberPlans": true,
        "filter": {
          "contractGroupPlanIds": [
            "0gpxx0000000001AAA"
          ],
          "objectName": "Contact",
          "recordIds": [
            "003xx000004WhKhAAK"
          ]
        }
      }
    }
  ]
}
```

This sample response is for the Generate Group Census From Insurance Contract action.


```nolang
[
  {
    "actionName": "generateCensus",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "insGenerateCensusRep": {
        "message": "Census generation started successfully",
        "groupCensusId": "0rfxx0000004C92AAA",
        "requestId": "08Pxx0000000001EAA"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

