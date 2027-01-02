---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69c0f78726c99e8d9c6f8f7cb9c7eeebe7cfdd34a5be8371ba54c6ca2e47957c
title: Generate or Update Group Census Members Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-generate-refresh-census-members.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-generate-refresh-census-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f98f3c305ac7df2e1a41d1f21d03dc4d95ccf635f78bb16f62aa0bca6eb218a
products:
  - Insurance
---

# Generate or Update Group Census Members Action

Generate or update group census members and their plan configuration details based on policy information from an insurance contract for one or more person accounts or contacts.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/generateRefreshCensusMembers`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contractId`|string|Required. ID of the insurance contract whose policy data is used to generate or update the group census member information for the associated group census.|
|`insGenerateRefreshCensusMembersInputRep`|Apex-defined|Required. An `Apex ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep` record that contains the configuration details for generating or updating a group census synchronously.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`insGenerateRefreshCensusMembersRep`|Apex-defined|An Apex `ConnectApi.InsuranceGenerateRefreshCensusMembersRep` record that contains the ID of the processed group census record and a list of errors, if any.|

## Example

**POST**

This sample request is for the Generate or Update Census Members action.


```nolang
{
  "inputs": [
    {
      "contractId": "800xx0000004C92AAE",
      "insGenerateRefreshCensusMembersInputRep": {
        "censusName": "Acme Enrollment Census 2026",
        "censusType": "Enrollment",
        "groupCensusId": "0rfxx0000004C92AAA",
        "policyEffectiveDate": "2026-01-01",
        "shouldGenerateCsv": true,
        "shouldIncludeMemberPlans": true,
        "personAccountIds": [
          "001xx000003DGb2AAG"
        ],
        "contactIds": [
          "003xx000004WhKhAAK"
        ],
        "policyIds": [
          "0YTxx0000004C92GAE"
        ],
        "additionalFields": {
          "members": [
            {
              "memberId": "0YLxx0000004C92EAG",
              "fields": [
                {
                  "key": "Status__c",
                  "value": "Active"
                }
              ]
            }
          ]
        }
      }
    }
  ]
}
```

This sample response is for the Generate or Update Census Members action.


```nolang
[
  {
    "actionName": "generateRefreshCensusMembers",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "insGenerateRefreshCensusMembersRep": {
        "isSuccess": true,
        "groupCensusId": "0rfxx0000004C92AAA"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

