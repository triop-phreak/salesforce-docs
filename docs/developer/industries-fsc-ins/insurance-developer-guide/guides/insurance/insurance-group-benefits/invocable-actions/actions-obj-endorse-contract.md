---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e9e8de088941fb36c2f79479d28a6e0881f5e63699a7da67899e8f22dd86f7d
title: Endorse Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-endorse-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-endorse-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 395c9a3260c1443dab844b5113c18522a0618d09768c9f80ac6ce6f429933672
products:
  - Insurance
---

# Endorse Contract Action

Create an endorsed contract version from an existing contract based on the quote for mid-term adjustments.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/endorseContract`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`insuranceContractEndorseInputRepresentation`|Apex-defined|Required. An Apex ConnectApi.InsuranceContractEndorseInputRepresentation record that contains the details to endorse an insurance contract.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`insuranceContractEndorseOutputRepresentation`|Apex-defined|An Apex ConnectApi.InsuranceContractEndorseRepresentation record that contains the status of the action, any error messages, and the ID of the endorsed contract.|

## Example

**POST**

This sample request is for the Endorse Contract action.


```nolang
{
  "inputs": [
    {
      "insuranceContractEndorseInputRepresentation": {
        "quoteId": "0Q0xx0000004CtoCAE",
        "effectiveDate": "2026-02-01",
        "updateExistingContractDates": false,
        "additionalFields": {
          "insuranceContractItemList": [
            {
              "entity": "Contract",
              "fields": {
                "data": [
                  {
                    "key": "Description",
                    "value": "Renewed for FY2026"
                  }
                ]
              }
            },
            {
              "entity": "ContractGroupPlan",
              "productPath": "dentalBasic",
              "fields": {
                "data": [
                  {
                    "key": "EnrollmentEndDate",
                    "value": "2025-12-31"
                  }
                ]
              }
            }
          ]
        }
      }
    }
  ]
}
```

This sample response is for the Endorse Contract action.


```nolang
[
  {
    "actionName": "endorseContract",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "insuranceContractEndorseOutputRepresentation": {
        "errors": [],
        "isSuccess": true,
        "message": "Contract was created from the quote",
        "contractId": "800xx0000004C92AAE"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

