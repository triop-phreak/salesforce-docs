---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f373ae7c7a99acf2f4cb5421392f864a8e2ad6faa1d0ae19bc3f6d8542a7cec
title: Gate Values Result Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-gate-values-result.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-gate-values-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7da2f07140f3f19fc73cdd3060ce726e28977c85386d4e34f3d49605cf55952
products:
  - Media
---

# Gate Values Result Details

Understand per-gate resolution details, including the computed gate value and gate-specific error metadata.

## JSON Example


```nolang
{
  "errorCode": null,
  "errorMessage": null,
  "value": true
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`errorCode`|String|Error code returned for a gate when the gate value cannot be resolved successfully.|Optional|67.0|
|`errorMessage`|String|Error message that explains the per-gate failure reason when evaluation fails.|Optional|67.0|
|`value`|Boolean|Resolved gate value. If evaluation fails, this field can return the fallback default gate value.|Optional|67.0|

