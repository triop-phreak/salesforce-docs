---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3f6d2ac4b11d79d93dc16e201ad529dfeba85407d698b03e9e438fe65a314a1
title: Sales Transaction Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-place-sales-transaction-error-response.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-place-sales-transaction-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 497d5a1c7646204d6f92aa1c316821d6487cc99d914a4a58ce9d9b2199b2c6ec
products:
  - Industry Solutions
---

# Sales Transaction Error Response

Output representation of the error details associated with the API request.

## JSON Example


```nolang
{
  "errorResponse": {
    "errorCode": "INVALID_API_INPUT",
    "message": "Include record type and method in the request and try again.",
    "referenceId": "refQuoteItem2"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Small, 63.0|63.0|
|`message`|String|Error message for the resultant error.|Small, 63.0|63.0|
|`referenceId`|String|Unique ID that’s associated with the specific error for tracking and reference purposes.|Small, 63.0|63.0|

