---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f819bca92bc2c414279ef9e51794d944be3d23f95be905a228d10a7ed103350a
title: Media Gates Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-media-gates-output.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-media-gates-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7ef4233b69cf203cf648b5c7d3f9debef4e60b090fec3319042bbed14a80305
products:
  - Media
---

# Media Gates Response

Retrieve request-level media gate errors and per-gate evaluation outcomes for each requested gate name.

## JSON Example


```nolang
{
  "error": null,
  "gateResults": {
    "MediaAdServerEnabled": {
      "errorCode": null,
      "errorMessage": null,
      "value": true
    },
    "MediaLineItemBulkEditEnabled": {
      "errorCode": null,
      "errorMessage": null,
      "value": false
    }
  }
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`error`|[Media Error Details](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-media-error-details.md)|Request-level error returned for invalid input, such as missing gate names or unsupported gate request size.|Optional|67.0|
|`gateResults`|Map\<String, [Gate Values Result Details](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-gate-values-result.md)>|Map keyed by gate name, with each entry containing the resolved value and optional per-gate error details.|Optional|67.0|

