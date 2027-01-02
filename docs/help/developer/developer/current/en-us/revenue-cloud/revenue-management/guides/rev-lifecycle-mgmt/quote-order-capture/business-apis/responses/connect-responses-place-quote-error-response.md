---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01c79567ada637a15fb0abd9af3e8f5c85d5c6cdc159adde4da172e31f94d889
title: Place Quote Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-quote-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-quote-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b871bdbe7575267b53b5e409066b5fe3089bdec21ea8fd86aec28cb4606e3c8
products:
  - Revenue Cloud
---

# Place Quote Error Response

Output representation of the error responses of a place quote request.

## JSON Example


```nolang
{
 "errorCode": "INVALID_API_INPUT",
 "message": "Include record type and method in the request and try again.",
 "referenceId": "refQuoteItem2"
 }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Error code representing the type of error encountered in the create place quote request.|Small, 60.0|60.0|
|`message`|String|Message stating the reason for the error, if any.|Small, 60.0|60.0|
|`reference​Id`|String|Reference ID associated with the specific error instance for tracking and reference purposes.|Small, 60.0|60.0|

