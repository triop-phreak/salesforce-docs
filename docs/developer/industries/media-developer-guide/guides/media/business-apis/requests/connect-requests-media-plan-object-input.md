---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b418a006eec5f9c140f7b050d02ef4e9a95e58900c33aba0e21c81a4430388cb
title: Media Plan Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-media-plan-object-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-media-plan-object-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 976a0d52163db4f3c5e4392cc5ebebdef92ab04e43cdfc3286edfa5e96217ac9
products:
  - Media
---

# Media Plan Object Input

Provide a map-style value wrapper used for dynamic field updates in media plan line item bulk edit requests.

## JSON Example


```nolang
{
  "value": "2026-07-01"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`value`|Object|Value assigned to the target field in the bulk edit payload. The data type depends on the field being updated.|Optional|62.0|

