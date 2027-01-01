---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e8b81b551d22459e7e51895b2363539a4e5ef24f0d9fb28222333e7b9dcbb96
title: Stock Rotation Output Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/business-apis/responses/connect-responses-stock-rotation-output-error.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-stock-rotation-output-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 252cd1acfef59471ac9283100f4f02925a6bcca0d207f5e9d940dbed764fa9da
products:
  - Sales Cloud
---

# Stock Rotation Output Error

Represents an error returned by a stock rotation action, including the error code and a message explaining the failure.

## JSON Example

```nolang
{
 "errorDetails": [
    {
      "code": "VALIDATION_ERROR",
      "message": "Action type is required"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The error code for the failure.|Big, 66.0|66.0|
|`message`|String|The error message for the failure.|Big, 66.0|66.0|

