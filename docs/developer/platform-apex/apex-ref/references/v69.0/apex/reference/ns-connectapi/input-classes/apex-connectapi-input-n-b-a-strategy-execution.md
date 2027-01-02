---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1cac205c5d1fda9d9663372ebbf30c2316aa2eb67e61386b76a0beb02384158
title: ConnectApi.NBAStrategyInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-n-b-a-strategy-execution.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-n-b-a-strategy-execution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe3306b2fb936789362541c862529400a4c1e212a80650b08f13c38c9472d03b
products:
  - Salesforce Platform
---

# ConnectApi.NBAStrategyInput

A recommendation strategy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextRecordId`|String|ID of the context record. For example, if the next best action is on a case detail page, the ID of the case.|Optional|45.0|
|`maxResults`|Integer|Maximum number of results. Valid values are from 1 to 25. The default is 3.|Optional|45.0|
|`strategyContext`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Variable and value mappings for the strategy.|Optional|45.0|
|`debugTrace`|Boolean|Specifies whether to return trace and debug information in the response (`true`) or not (`false`). If unspecified, the default is `false`.|Optional|45.0|

