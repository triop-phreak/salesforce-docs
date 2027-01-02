---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1178d1100f979155488db9069645b1bd271fa29fa9f5c1de4454a248be557973
title: Clone Sales Transaction Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-clone-sales-transaction-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-clone-sales-transaction-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c692e672a1c42e4e598fc06d0db3073e6c4c9988c6b2c3096ae32ed700042929
products:
  - Revenue Cloud
---

# Clone Sales Transaction Error Response

Output representation of the errors that occur during the clone sales transaction operation.

## JSON Example


```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_API_INPUT",
      "message": "Specify only one record",
      "referenceId": "0QLxx0000004CBYGA2"
    }
  ]
}
```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`errorCode`|String|Code associated with the error.|64.0|
|`message`|String|Message associated with the error.|64.0|
|`referenceId`|String|Reference ID associated with the error.|64.0|

