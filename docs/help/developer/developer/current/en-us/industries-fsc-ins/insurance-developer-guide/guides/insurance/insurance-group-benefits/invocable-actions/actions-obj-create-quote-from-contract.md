---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80baf70872d658cda220938099f9b4c5d3dc4e63e697eb05a51f6dd51b0ba7a2
title: Create Quote From Insurance Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-create-quote-from-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-create-quote-from-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 011ecee83364d4bf4a0be4896c735c05dbd59680e111a74ef74cff7ae3e1e414
products:
  - Insurance
---

# Create Quote From Insurance Contract Action

Create an endorsement or renewal quote from an existing contract for group insurance.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createQuoteFromInsContract`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`insCreateQuoteFromContractInputRep`|Apex-defined|Required. An Apex ConnectApi.InsCreateQuoteFromContractInputRep record that contains the contract ID and details of the quote to be created.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`quoteId`|string|ID of the quote that's created from the contract.|

## Example

**POST**

This sample request is for the Create Quote From Insurance Contract action.


```nolang
{
  "inputs": [
    {
      "insCreateQuoteFromContractInputRep": {
        "contractId": "800xx0000004C92AAE",
        "name": "QuoteFromContract1",
        "eventEffectiveFromDate": "2025-03-11",
        "eventEffectiveToDate": "2026-03-11",
        "transactionType": "GB Endorsement",
        "insuranceQuoteType": "Endorsement",
        "groupCensusId": "0rfxx0000004C92AAA",
        "ratingDate": "2025-03-11",
        "censusRatingType": "Summary",
        "configOptions": {
          "executeConfigurationRules": true,
          "executeQualificationRules": true
        },
        "additionalFields": {
          "insuranceQuoteItemList": [
            {
              "entity": "Quote",
              "fields": {
                "data": [
                  {
                    "key": "StandardAmount",
                    "value": 80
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

This sample response is for the Create Quote From Insurance Contract action.


```nolang
[
  {
    "actionName": "createQuoteFromInsContract",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "quoteId": "0Q0xx0000004C92AAE"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

