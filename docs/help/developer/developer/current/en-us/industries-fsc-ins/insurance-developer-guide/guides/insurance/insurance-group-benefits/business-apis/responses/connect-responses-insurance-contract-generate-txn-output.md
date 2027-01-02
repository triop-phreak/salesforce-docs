---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75d0544758a5d4bc97231b738691d97031d10d8604968625863b8eaa650d61f2
title: Insurance Contract Transactions Generation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contract-generate-txn-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contract-generate-txn-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9a7321385eb2aee6f64cceae57df23cf99d15692edb92139ce2c9f07ece2f9
products:
  - Insurance
---

# Insurance Contract Transactions Generation Response

Output representation of the details when you start asynchronous generation of contract transactions for a group benefits contract.

## JSON Example


```nolang
{
    "errors": [],
    "isSuccess": true,
    "jobIdentifier": "15UVW000001KERF2A4",
    "message": "Contract Transaction Generation job created successfully"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while starting transaction generation. Shows `null` when the request succeeds.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the transaction generation request started successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`jobIdentifier`|String|ID of the asynchronous job that generates the contract transaction. Use this ID to track the job status.|Small, 68.0|68.0|
|`message`|String|Status message for the transactions generation request.|Small, 68.0|68.0|

