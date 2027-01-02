---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0a4f23c6b2be7c754563d435e09b04bf1dff93bcb48734549703f88b5302be
title: Insurance Contract Transactions Generation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-contract-generate-txn-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-generate-txn-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af636bfcc707e6aabad6620019a6a7a8057e299acbfe38fcd94f41adfab99ec4
products:
  - Insurance
---

# Insurance Contract Transactions Generation Input

Input representation of the date range and job name to generate contract transactions for a group benefits contract.

## JSON Example


```nolang
{
 "transactionName": "Q1-2026-Transactions",
 "startDate": "2026-01-01",
 "endDate": "2026-03-31"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`endDate`|String|End date of the time period for which you want to generate contract transactions, in YYYY-MM-DD format. Must be on or after the `startDate`.|Optional|68.0|
|`startDate`|String|Start date of the time period for which you want to generate contract transactions, in YYYY-MM-DD format.|Optional|68.0|
|`transactionName`|String|Name of the transaction generation job. Use a descriptive name so that you can identify the job later.|Optional|68.0|

