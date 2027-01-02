---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e32edc41c332697a3c3291005694bc34c527a3c88c050e42c367d6b224f141a
title: Ad Space Location Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-ad-space-location-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-ad-space-location-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a597c724052c143deae31b53714ad12239c643bb7d8d428786f4f965b02e4082
products:
  - Media
---

# Ad Space Location Details Response

Review paginated ad space location list-view results and cursor details for subsequent pages.

## JSON Example


```nolang
{
  "nextCursor": "eyJsb2NhdGlvbl9pZCI6IjBMT3h4MDAwMDAwMUFiY0dBRSJ9",
  "pageSize": 25,
  "results": []
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`nextCursor`|String|Opaque cursor to fetch the next page. Null when no more records exist.|Optional|68.0|
|`pageSize`|Integer|Number of records returned per page.|Optional|68.0|
|`results`|Object[]|Ad space location rows matching the supplied filter criteria.|Optional|68.0|

