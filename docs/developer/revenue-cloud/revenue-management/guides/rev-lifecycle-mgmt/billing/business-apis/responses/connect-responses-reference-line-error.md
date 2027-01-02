---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6219fe2ae5f0990b27b6065aa8ef530f7ecda8e08cd2b2a8406f2c2126738d3a
title: Reference Line Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-reference-line-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-reference-line-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547c684489a29158466c940937334057f04328388dd270a6d8b889b62682d707
products:
  - Revenue Cloud
---

# Reference Line Error

Output representation of the details of the line level errors.

## JSON Example

If the API request fails, the `referenceLineErrorResults` property contains a list of errors grouped by the invoice line IDs.


```nolang
[
  {
    "referenceLineId": "5TV9A000007x2gz",
    "errors": [
      {
        "errorCode": "INVALID_INPUT",
        "message": "Invalid invoice line id"
      }
    ]
  }
]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors with error code and error message for the specified invoice line ID.|Big, 62.0|62.0|
|`reference​LineId`|String|ID of the invoice line specified in the API request that has an issue, causing the API request to fail.|Small, 62.0|62.0|

