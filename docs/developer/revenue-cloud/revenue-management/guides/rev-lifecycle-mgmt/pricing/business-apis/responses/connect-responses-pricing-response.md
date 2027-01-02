---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fee430331933fdda00f5111ce3c767b05b3b08314265aa279818ce3c62083410
title: Pricing Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bf957b32184d8118f4ee05813c05148ba27e04922e9c6aeaf7b966a82d9746c
products:
  - Revenue Cloud
---

# Pricing Response

Output representation of the pricing request.

## JSON Example


```nolang

{
    "success": true,
    "executionId": "zu81o5hBCrFzyd5LWZk"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Errors while processing the request, if any.|Small, 60.0|60.0|
|`execution​Id`|String|Auto-generated alphanumeric string for correlation to extract async waterfall and context persistence status.|Small, 60.0|60.0|
|`success`|Boolean|Indicates if the request is successful (`true`) or not (`false`).|Small, 60.0|60.0|

