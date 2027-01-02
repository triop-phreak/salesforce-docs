---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56bba3654890d9309e10dad96e2ecc2f611a1aa03c9a161781babaee1c79e16d
title: Insurance Create Quote From Contract Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-create-quote-from-contract-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-create-quote-from-contract-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfaeec43ad0656fdbe49f3527b14ff6f8f75975df905ab571c17ff8b501fc6ba
products:
  - Insurance
---

# Insurance Create Quote From Contract Response

Response returned when creating a group benefits quote from an existing contract.

## JSON Example


```nolang
{
  "message": "Quote created successfully",
  "isSuccess": true,
  "quoteId": "0Q0xx0000004C92AAE",
  "errors": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while creating the quote. Shows `null` when the request succeeds.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the quote is created successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`message`|String|Status message for the quote creation request.|Small, 68.0|68.0|
|`quoteId`|String|ID of the quote created from the contract.|Small, 68.0|68.0|

