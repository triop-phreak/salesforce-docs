---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b722dba6fb333e466f152dabba56ac6e0dd1e14d97bf87e41687b97ed3efa13
title: Insurance Issue Contract Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-issue-contract-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-issue-contract-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7636f5ef7bf808cc345cca385879f0bafd6e842ee867d57f9381464a6b0634c7
products:
  - Insurance
---

# Insurance Issue Contract Input

Input representation of the details, such as the quote ID, contract dates, enrollment window, and optional term and additional fields to use to synchronously issue a group benefits contract from a quote.

## JSON Example


```nolang
{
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
        "entity": "InsuranceContract",
        "fields": {
          "data": [
            {
              "key": "myCustomPickList__c",
              "value": "Alive"
            },
            {
              "key": "EnrollmentEndDate",
              "value": "2022-01-20"
            },
            {
              "key": "EnrollmentStartDate",
              "value": "2021-01-20"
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[Insurance Contract Item Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-item.md)[]|List of additional fields to add to contract items.|Optional|68.0|
|`contractEndDate`|String|End date of the contract in ISO 8601 YYYY-MM-DD format. If specified, this value overrides the contract end date that’s derived from the quote.|Optional|68.0|
|`contractStartDate`|String|Start date of the contract in ISO 8601 YYYY-MM-DD format. If specified, this value overrides the contract start date that’s derived from the quote.|Optional|68.0|
|`contractTerm`|Integer|Duration of the contract in months. If specified, this value overrides the contract term derived from the quote.|Optional|68.0|
|`quoteId`|String|ID of the quote from which you want to issue the contract.|Required|68.0|
|`transactionDetailLevel`|String|Level of transaction detail to include when issuing the contract. Valid values are: `PLAN_LEVEL`, `COVERAGE_LEVEL`, `CHARGE_LEVEL`. The default value is `PLAN_LEVEL`.|Optional|68.0|

