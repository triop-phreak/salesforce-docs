---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caac6c9917b1fd08af0c0fcc61fbded27f8693759b5bf13fd73368024dbba279
title: Contract Endorsement Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contract-endorse.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contract-endorse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08aab2b6f976c8a2100667969735892f86c0a4bbbebcbe2b94c7226c0985805a
products:
  - Insurance
---

# Contract Endorsement Response

Output representation of the details when an endorsed contract version is created from a quote.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "message": "Contract was created from the quote",
  "contractId": "800xx0000004C92AAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contractId`|String|ID of the endorsed contract that's created.|Small, 68.0|68.0|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while endorsing the contract. Empty when the request succeeds.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the endorsed contract is created successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`message`|String|Status message for the contract endorsement request.|Small, 68.0|68.0|

