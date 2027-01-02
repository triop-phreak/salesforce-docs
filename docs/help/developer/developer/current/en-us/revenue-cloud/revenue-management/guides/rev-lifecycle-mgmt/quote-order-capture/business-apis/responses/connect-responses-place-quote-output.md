---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6607f40952bf70c70092a44d1a3bc47eb0bc03c4a4f303908c0716470129158
title: Place Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-quote-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-quote-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dba3cc9766dc14f2d228950af32544829b4295738b1a401732c5d3f78c035da4
products:
  - Revenue Cloud
---

# Place Quote

Output representation of the request to create or update a quote.

## JSON Example

This example shows a sample response of the place quote request.


```nolang
{
    "quoteId": "0Q0xx0000004E2mCAE",
    "requestIdentifier": "95Txx0000004Cx2",
    "responseError": [],
    "statusURL": "/services/data/v60.0/sobjects/RevenueAsyncOperation/95Txx0000004Cx2EAE",
    "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`quoteId`|String|ID of the quote created after a successful request.|Small, 60.0|60.0|
|`request​Identifier`|String|Unique request identifier that can be used to poll the async request.|Big, 60.0|60.0|
|`response​Error`|[Place Quote Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-quote-error-response.md) []|List of errors encountered during the synchronous processing.|Small, 60.0|60.0|
|`status​URL`|String|Asynchronous status URL to track the operation, if available.|Big, 60.0|60.0|
|`success`|Boolean|Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).|Small, 60.0|60.0|

