---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45945fd94f4d36794da8dcf3b69c7bf641bcfae8206f7728b9dbe0eee4665e29
title: Get Media Gate Values (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/resources/connect-resources-media-gates.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-media-gates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7652b2e984c9255ff7f3d8cd64b3c5fd2fbeded971d645cb31ece9bd60b8f75
products:
  - Media
---

# Get Media Gate Values (GET)

Fetch Media feature gate values by gate name and optionally provide a default value used when a gate cannot be evaluated.

## Resource


```nolang
/connect/media/gates
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/media/gates?names=MediaAdServerEnabled,MediaLineItemBulkEditEnabled&defaultValue=false
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

67.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`names`|String|Comma-separated list of gate names to evaluate. Provide at least one gate name.|Required|67.0|
|`defaultValue`|Boolean|Fallback gate value returned when a requested gate cannot be resolved.|Optional|67.0|

## Response Body for GET

[Media Gates Response](https://developer.salesforce.com/docs/industries/media-developer-guide/responses/connect-responses-media-gates-output.md)

