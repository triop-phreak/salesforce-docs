---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b570e52ec093ac3ddd3ec30b731437dc3b4e99eb4f4bb5612477a3ed64dfa533
title: Void Posted Credit Memo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-void-posted-credit-memo-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-void-posted-credit-memo-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56f6dec8fdf468a101f71fa645819f9db5c7b616280f44f4257c39c90897e114
products:
  - Revenue Cloud
---

# Void Posted Credit Memo

Output representation of the request to void a posted credit memo.

## JSON Example

This example shows a sample success response.


```nolang
{
  "errors": null,
  "statusURL": "/services/data/v68.0/sobjects/AsyncOperationTracker/16Pxx0000004LdkEAE",
  "debitMemoId": "4Dmxx00000000XtAAK",
  "success": true
}
```

This example shows a sample error response.


```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_STATUS",
      "message": "CreditMemo 50gxx00000000XtAAI is not in the Posted status."
    }
  ],
  "debitMemoId": "",
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`debitMemoId`|String|ID of the created debit memo.|Big, 66.0|66.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-response.md)[]|List of errors specific to this API request that were encountered during voiding the credit memo.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|Big, 66.0|66.0|
|`statusURL`|String|Status URL for tracking this operation.|Big, 66.0|66.0|

