---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89f3b1b046d0c0a7c8c20c5315b6274dbef03a1914cb581c407d548d501c7e7d
title: Process Addl Txn Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-process-addl-txn-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-process-addl-txn-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 771bf8d7eacfa497404f19729decfcaf8e5ef9121d867e1441830a8296fb8b28
products:
  - Manufacturing
---

# Process Addl Txn Output

Result of the additional product item transaction process.

## JSON Example


```nolang
{
  "isSuccess": true,
  "processedProductItemIds": ["sample-product-item-id-1", "sample-product-item-id-2"],
  "unprocessedProductItemIds": [],
  "errorCode": "",
  "errorMessage": ""
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|The error code if the request or process fails.|Big, 67.0|67.0|
|`errorMessage`|String|The detailed error message describing the failure.|Big, 67.0|67.0|
|`isSuccess`|Boolean|Indicates whether the transaction process was successful.|Big, 67.0|67.0|
|`processedProductItemIds`|String[]|List of product item IDs that were successfully processed.|Big, 67.0|67.0|
|`unprocessedProductItemIds`|String[]|List of product item IDs that could not be processed.|Big, 67.0|67.0|

