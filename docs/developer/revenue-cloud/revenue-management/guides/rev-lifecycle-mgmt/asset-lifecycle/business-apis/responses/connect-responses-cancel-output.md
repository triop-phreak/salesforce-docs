---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba7ce336bd221a827a4a780d93b892dafd779f219f25827aac61be55f6a38d54
title: Cancellation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/responses/connect-responses-cancel-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-cancel-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af30f5b5c777e8590cfa62773a7bfb02ef5cbe0696f3da305e5508f9bf6c79c3
products:
  - Revenue Cloud
---

# Cancellation

Output representation of the details of a cancellation record.

## JSON Example


```nolang
{
  "cancellationRecordId": "0Q0xx0000004NsSCAU",
  "errors": [
    {
      "errorCode": "REQUIRED_FIELD_MISSING",
      "errorMessage": "Specify a value for quantityChange, and try again."
    }
  ],
  "requestId": "16Pxx0000004NIy",
  "success": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`cancellation​RecordId`|String|ID of the cancellation record that’s created for a quote or an order.|Small, 62.0|62.0|
|`errors`|[ARC Base Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-assets-arc-error.md)[]|Error responses if the creation of a cancellation record fails.|Small, 62.0|62.0|
|`requestId`|String|Request ID that’s used to track the async request.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

