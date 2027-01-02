---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7562a1c606decb29663f20bea39413fdf21e58c6a51b40ebaefb7bdda22aa5eb
title: Credit Memo Post
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-post-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-post-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db073999aa3fcb4434bfa2edf46f13b231f9f2e1d8bf6969ed4c182233835f64
products:
  - Revenue Cloud
---

# Credit Memo Post

Output representation of the request to post a credit memo.

## JSON Example

This example shows a sample successful response.


```nolang
{
  "errors": [],
  "requestIdentifier": "d3a9d9ce-2a83-4a08-bcf3-df0348a0008c",
  "statusURL": "/services/data/v68.0/sobjects/AsyncOperationTracker/16PDU000000A4oz2AC",
  "success": true
}
```

This example shows a sample error response.


```nolang
{
  "errors": [
    {
      "errorCode": "BAD_REQUEST",
      "message": "You can post up to 1 credit memo at a time."
    }
  ],
  "requestIdentifier": "9065b043-dcc3-4dcf-b5a1-55fdf5a79f7b",
  "statusURL": "",
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`| |List of errors encountered during the processing of the API request.|Big, 65.0|65.0|
|`requestIdentifier`|String|Unique request identifier for the request.|Big, 65.0|65.0|
|`statusURL`|String|Status URL for tracking this operation.|Big, 65.0|65.0|
|`success`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|Big, 65.0|65.0|

