---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d66337cf660168c04b0d0d0e77e708c42812c3d71960681675875cbb14367b6c
title: Place Order Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-order-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 343768d2af4f1aae8ce57b0bb8f10b0c2da56945bda5e9b97feb2c90373cec6f
products:
  - Revenue Cloud
---

# Place Order Response

Output representation of the request to create or update an order.

## JSON Example


```nolang
{
  "requestId": "16PRM0000004DBq",
  "orderId": "801S70000001VKgIAM",
  "success": true,
  "errors": [],
  "statusURL": "/services/data/vXX.X/sobjects/AsyncOperationTracker/16PRM0000004DBq"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Place Order​Error​Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-order-error-response.md)[]|List of errors encountered during the synchronous processing.|Small, 60.0|60.0|
|`orderId`|String|ID of the order created after a successful request.|Small, 60.0|60.0|
|`requestId`|String|Request ID of the process to query asynchronous status of the place order API.|Small, 60.0|60.0|
|`status​URL`|String|Asynchronous status URL of the request, if available.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).|Small, 60.0|60.0|

