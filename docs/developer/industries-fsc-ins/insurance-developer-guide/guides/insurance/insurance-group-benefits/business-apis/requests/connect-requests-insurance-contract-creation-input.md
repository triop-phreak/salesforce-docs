---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79aad5facc78d466f3afbb1049740ee7db2516a4f54cbae97d7bca72eb754aae
title: Contract Creation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-contract-creation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-creation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec0630b17760d681e9be7bfe96fd3299a6db56c665dee8ea3c86882ec5b49021
products:
  - Insurance
---

# Contract Creation Input

Input representation for creating group benefits contract.

## JSON Example


```nolang
{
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[Contract Item](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-contract-item.md)[]|List of additional fields to add to contract items.|Optional|65.0|
|`contractEndDate`|String|End date of the contract.|Required|65.0|
|`contractStartDate`|String|Start date of the contract.|Required|65.0|
|`contractTerm`|Integer|Contract terms in months.|Optional|65.0|
|`enrollmentEndDate`|String|End date for plan enrollment.|Optional|65.0|
|`enrollmentStartDate`|String|Start date for plan enrollment.|Optional|65.0|
|`quoteId`|String|ID of the quote to create the contract from.|Required|65.0|

