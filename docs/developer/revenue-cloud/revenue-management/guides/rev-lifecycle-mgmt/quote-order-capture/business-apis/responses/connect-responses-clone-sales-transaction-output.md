---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bd5df66931a8227e8f7c576324af9020f2f50c92977f7d56dd9aba39861e2f5
title: Clone Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-clone-sales-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-clone-sales-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a93c1c555f5f1ad455e3daf1227fe05d879b7777d37af91a1102afcbec135e39
products:
  - Revenue Cloud
---

# Clone Sales Transaction

Output representation for the result of cloning records within a sales transaction.

## JSON Example

This example shows a sample of a successful response.


```nolang
{
    "requestId": "9356bcbf04f06e22360a09807c13e1d4e395",
    "salesTransactionId": "0Q0SG000000ACxf0AG",
    "errors": [],
    "success": true
}
```

This example shows a sample error response.


```nolang
{
    "requestId": "9356bcbf04f06e22360a09807c13e1d4e395",
    "salesTransactionId": "0Q0SG000000ACxf0AG",
    "errors": [
        {
            "errorCode": "INVALID_API_INPUT",
            "message": "Specify only one record",
            "referenceId": "0QLxx0000004CBYGA2"
        }
    ],
    "success": false
}
```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`requestId`|String|Request ID of the process that can be used to query the async status.|64.0|
|`salesTransactionId`|String|ID of the quote line item, order item, quote line group, or order item group record.|64.0|
|`success`|Boolean|Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).|64.0|
|`errors`|[Clone Sales Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-clone-sales-transaction-error-response.md)[]|List of errors encountered during synchronous processing.|64.0|

