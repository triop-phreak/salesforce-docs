---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5f46761c4e6e3261cb3d54c7436b6bba2374d3706b947fcd7b13de0f7c1ca28
title: Create Contract From Quote Asynchronous Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-create-contract-from-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-create-contract-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f3208293b560f4a5db8cccc4de90f04bd1381db8178f4cb3ec1b016e4ea5877
products:
  - Insurance
---

# Create Contract From Quote Asynchronous Action

Asynchronously create a group insurance contract from a quote.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createContractFromQuote`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`insuranceContractCreationInputRepresentation`|Apex-defined|Required. An Apex [ConnectApi.InsuranceContractCreationInputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-creation.md) object that contains the details of the contract to be created.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|ID of the asynchronous request that's created when the contract service is initiated.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "insuranceContractCreationInputRepresentation": {
        "quoteId": "0Q0SG000000DQA00AO",
        "contractStartDate": "2025-03-11",
        "contractEndDate": "2026-03-11",
        "enrollmentStartDate": "2025-01-01",
        "enrollmentEndDate": "2025-02-01",
        "contractTerm": 1,
        "additionalFields": [
          {
            "entity": "Contract",
            "fields": {
              "data": [
                {
                  "key": "CustomerSignedTitle",
                  "value": "Mr"
                }
              ]
            }
          },
          {
            "entity": "ContractGroupPlan",
            "instanceKey": "d5861be1-9920-42d9-8f43-093b0a709d35",
            "fields": {
              "data": [
                {
                  "key": "EligibilityCriteria",
                  "value": "testcriteria"
                }
              ]
            }
          }
        ]
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "createContractFromQuote",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "requestId": "15Uxx0000004XYZABC"
    }
  }
]
```

