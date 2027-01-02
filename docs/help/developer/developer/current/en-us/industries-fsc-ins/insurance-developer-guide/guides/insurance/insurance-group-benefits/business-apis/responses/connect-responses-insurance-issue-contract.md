---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74fdac485743152bc5ad0e551c2671cf468cc22d1deee4cd1bc0bc9a32adce7b
title: Issue Contract Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-issue-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-issue-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e125675e12e2737feb1b0852af4ada191c3c87f7b15a29fcffae5ca99261fd1
products:
  - Insurance
---

# Issue Contract Response

Output representation of the details when a group benefits contract is issued synchronously from a quote.

## JSON Example


```nolang
{
  "contractId": "800xx000000br2bAAA",
  "errors": [],
  "isSuccess": true,
  "message": "Contract issued successfully from quote."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contractId`|String|ID of the contract that's issued.|Small, 68.0|68.0|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while issuing the contract. Empty when the request succeeds.|Small, 68.0|68.0|
|`insuranceContractId`|String|ID of the insurance contract record associated with the issued contract.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the contract is issued successfully (`true`) or not (`false`).|Small, 68.0|68.0|

