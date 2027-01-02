---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7eae2b699a9b5a87ac1de60d23fae4b3b516e8aa7dcae2d118d1d3f5a5717bfb
title: Post Draft Credit Memo Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-post-draft-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-post-draft-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8b7ec5f76c054b9e1dac1952d5630de47e54df55aa15ec1180844603effe802
products:
  - Revenue Cloud
---

# Post Draft Credit Memo Action

Post a draft credit memo to a credit memo record for review and approval.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/postDraftCreditMemo`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`correlationId`|string|Splunk correlation ID to use to track messages that are related to the request and logged in Splunk by the different services involved in the request. If not specified, the service creates a random Universally Unique Identifier (UUID).|
|`creditMemoId`|string|Required. ID of the credit memo record in `Draft` status to be posted.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestIdentifier`|string|The UUID that's used to track the status of the asynchronous action.|
|`statusUrl`|string|The URL to use to check the status of the request.|

## Example

**POST**

This example shows a sample request that contains the ID of the credit memo to be posted.


```nolang
{
  "inputs": [
    {
      "creditMemoId": "50gDU00000001MdYAI"
    }
  ]
}
```

This example shows a sample successful response.


```nolang
[
  {
    "actionName": "postDraftCreditMemo",
    "errors": [],
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "statusUrl": "/services/data/v68.0/sobjects/AsyncOperationTracker/16PDU000000A4nw2AC",
      "requestIdentifier": "d3a9d9ce-2a83-4a08-bcf3-df0348a0008c"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

