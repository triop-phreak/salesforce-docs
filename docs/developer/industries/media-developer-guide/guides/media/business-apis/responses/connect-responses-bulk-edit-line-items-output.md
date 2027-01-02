---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adccaae3c12e830f22532f89601242aec915a389412bcc0efe438250892d5077
title: Bulk Edit Line Items Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-bulk-edit-line-items-output.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-bulk-edit-line-items-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca24fbba11533c6a66d6799dcb467433856d6ff84660c1d6afc2235644db94a
products:
  - Media
---

# Bulk Edit Line Items Response

Review asynchronous job tracking details and any media error information returned after a bulk line item edit request.

## JSON Example


```nolang
{
  "asynchronousJobId": "707xx0000123ABC",
  "asynchronousJobStatus": "QUEUED",
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`asynchronousJobId`|String|Identifier of the asynchronous job that processes the bulk edit request.|Optional|67.0|
|`asynchronousJobStatus`|String|Current state of the asynchronous job, such as queued, running, succeeded, or failed.|Optional|67.0|
|`errors`|[Media Error Details](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-media-error-details.md)[]|List of processing errors returned when the async job cannot complete the requested updates.|Optional|67.0|

