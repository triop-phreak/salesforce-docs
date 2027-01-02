---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a56a68cbd98e101468cdef96b50a4d5d1c03dc82a81cea64fe01b9236edea0c0
title: Contract Creation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contract-creation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contract-creation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0d82fa5432dbf76719e172178c336703efac5fdf5e4bb1fb42b4f96522314ab
products:
  - Insurance
---

# Contract Creation Response

Output representation of the group benefits Quote-to-Contract process.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "message": "Contract creation process has been initiated.",
  "requestId": "707p00000004C9wAAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|List of errors that occurred during processing.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the contract creation is successfully initiated (`true`) or not (`false`).|Small, 65.0|65.0|
|`message`|String|Status message for the contract creation process.|Small, 65.0|65.0|
|`requestId`|String|ID of the asynchronous bulk request job.|Small, 65.0|65.0|

