---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 986257081340c21d3595baa52c0f440ee5287fd26daf7c66c18f447f56c7315c
title: Insurance Contract Renewal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-contract-renewal-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-renewal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc5ef85bd872d284327e9391a7bf41da6e73b99f0c20f5240b1032cd3d189f49
products:
  - Insurance
---

# Insurance Contract Renewal Input

Input representation of the details, such as the quote ID, renewal and contract end dates, and optional enrollment window, term, target contract, and additional fields to create a renewed-term contract from a quote.

## JSON Example


```nolang
{
  "quoteId": "0Q0xx0000004CtoCAE",
  "renewalDate": "2026-03-11",
  "contractEndDate": "2027-03-11",
  "contractTerm": 12,
  "targetContractId": "800xx0000004C92AAE",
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
|`additionalFields`|[Insurance Contract Item Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-item.md)[]|List of additional fields to apply to contract objects when the renewed contract is created.|Optional|68.0|
|`contractEndDate`|String|End date of the renewed contract. Specify the date in the yyyy-MM-dd format.|Required|68.0|
|`contractTerm`|Integer|Duration of the renewed contract in months. The default value is 12.|Optional|68.0|
|`quoteId`|String|ID of the quote from which you want to create the renewed contract.|Required|68.0|
|`renewalDate`|String|Date that the renewed contract term starts. Specify the date in the yyyy-MM-dd format.|Required|68.0|
|`targetContractId`|String|ID of the existing contract that the renewal is based on, when you need to identify the prior contract explicitly.|Optional|68.0|

