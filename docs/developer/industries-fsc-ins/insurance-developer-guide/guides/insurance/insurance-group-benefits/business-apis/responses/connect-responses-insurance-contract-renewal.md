---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a57d418327790e3fe8ea4c6152e50390e5b114ea16a1e79411dbe64fed8a257
title: Contract Renewal Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contract-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contract-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7c10ab32d9fac3fe6a9db9cb48bf0262b4c13131bbe24905fae00b9b6404c50
products:
  - Insurance
---

# Contract Renewal Response

Output representation of the details when a renewed group benefits contract is created from a quote.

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
|`contractId`|String|ID of the renewed contract that's created.|Small, 68.0|68.0|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while renewing the contract. Empty when the request succeeds.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the renewed contract is created successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`message`|String|Status message for the contract renewal request.|Small, 68.0|68.0|

