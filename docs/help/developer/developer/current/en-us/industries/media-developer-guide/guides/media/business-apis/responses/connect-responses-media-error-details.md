---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62fde39760d746764ea6f95c8003e4d4652b0e0496f7d62af27cbf37047133cf
title: Media Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-media-error-details.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-media-error-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3782fd28d681466d5df3b9aee5d628d10428ce2b4d7e88d049577e223fd7adb
products:
  - Media
---

# Media Error Details

Inspect standardized media API error details that explain why asynchronous bulk edit processing failed.

## JSON Example


```nolang
{
  "code": "INVALID_FIELD_VALUE",
  "message": "One or more field values in the bulk edit request are invalid."
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`code`|String|Error code that classifies the failure encountered during processing.|Optional|67.0|
|`message`|String|Human-readable error message describing why the operation failed.|Optional|67.0|

