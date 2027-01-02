---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf17190bddd0aa113a81085dc5b16407fd62a60e703faf2f30970e820b5bf60c
title: Create Contract From Quote Synchronous Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-issue-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-issue-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 017dd180f79d1e9ea56ca5ec1f5c7849d6dfb4b4751b7a2963412fd3b7b0ce18
products:
  - Insurance
---

# Create Contract From Quote Synchronous Action

Issue a group insurance contract from a quote, creating both the contract and insurance contract records with the full contract group plan hierarchy, including their plan attributes and group class attributes.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/issueContract`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`insuranceIssueContractInputRepresentation`|Apex-defined|Required. An Apex ConnectApi.InsuranceIssueContractInputRepresentation record that contains the quote details to issue a contract.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`insuranceIssueContractOutputRepresentation`|Apex-defined|An Apex ConnectApi.InsuranceIssueContractRepresentation record that contains the result of the contract issue operation, including the contract and insurance contract IDs.|

## Example

**POST**

This sample request is for the Issue Contract From Quote Synchronous action.


```nolang
{
  "inputs": [
    {
      "insuranceIssueContractInputRepresentation": {
        "quoteId": "0Q0xx0000004C9OCAU",
        "contractStartDate": "2026-01-11",
        "contractEndDate": "2028-01-20",
        "transactionDetailLevel": "COVERAGE_LEVEL",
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

This sample response is for the Issue Contract From Quote Synchronous action.


```nolang
[
  {
    "actionName": "issueContract",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "insuranceIssueContractOutputRepresentation": {
        "contractId": "800xx000000br2bAAA",
        "errors": [],
        "isSuccess": true,
        "message": "Contract issued successfully from quote."
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

