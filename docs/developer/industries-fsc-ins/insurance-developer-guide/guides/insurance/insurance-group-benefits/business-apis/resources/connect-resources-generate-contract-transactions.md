---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72d04b6373dc6df1a8006e28d6a9f3b44992c358bf90341300205468636d681f
title: Generate Insurance Contract Transactions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-generate-contract-transactions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-contract-transactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19fae2d965479cf4331362f29879306b12508e54de2939ab09fe7d4e6513f8b
products:
  - Insurance
---

# Generate Insurance Contract Transactions (POST)

Generate contract-level transaction details for a group benefits contract over a specified date range. The API groups existing policy transactions into InsuranceContractTrxn (header) and InsuranceContractTrxnDetail (line item) records. This API runs asynchronously and returns a job ID to track the job status.

## Resource

`{contractId}` is a placeholder.


```nolang
/connect/insurance/contracts/{contractId}/actions/generate-transactions
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/800xx0000004C92AAE/actions/generate-transactions
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the insurance contract.|Required|68.0|

## Request Body for POST


[Insurance Contract Transactions Generation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-contract-generate-txn-input.md)

## Response Body for POST

[Insurance Contract Transactions Generation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-contract-generate-txn-output.md)

