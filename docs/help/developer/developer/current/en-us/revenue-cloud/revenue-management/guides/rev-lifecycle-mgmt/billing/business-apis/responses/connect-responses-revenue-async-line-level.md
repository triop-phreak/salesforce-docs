---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f170d00bf3c915fab111181910a1506a3ad82d1a9487364d170ae0a72ba2bec
title: Revenue Async Line Level
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-revenue-async-line-level.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-revenue-async-line-level.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 115e5dae6daf9c01dc35699b391e0d648cdca8e1385c1b9e660bb91bcfcb52da
products:
  - Revenue Cloud
---

# Revenue Async Line Level

Output representation of the result of the API request for the async line level operations.

## JSON Example


```nolang
  {
  "success": true,
  "requestIdentifier": "237e9877-e79b-12d4-a765-321741963000",
  "errors":[]
}
```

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
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|Details of errors, if any.|Big, 62.0|62.0|
|`referenceLine​Error​Results`|[Reference Line Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-reference-line-error.md)[]|List of errors grouped by the invoice line IDs if the API request fails.|Big, 62.0|62.0|
|`reference​Line​Type`|String|Reference type for the reference line entity in the `referenceLineErrorResults` property.|Big, 62.0|62.0|
|`request​Identifier`|String|Unique identifier of the request.|Big, 62.0|62.0|
|`status​URL`|String|URL to track the status of the operation.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Big, 62.0|62.0|

