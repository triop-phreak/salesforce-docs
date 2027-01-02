---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd8f4f43954bc416562d32dffee566f56caed475e5dd2da57f3927aa0d3d462d
title: ConnectApi.CdpSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54ad37c4d93bdb78314a64db2b091f76cbbb84f29d5482ee07a75f97bb53978d
products:
  - Salesforce Platform
---

# ConnectApi.CdpSegmentInput

Segment input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalMetadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of additional metadata.|Optional for creating a segment<br/>Not supported for updating a segment|55.0|
|`dataSpace`|String|Segment dataspace. In API version 59.0 and later, this property is not available. Use the `dataspace` request parameter instead.|Optional|57.0–58.0|
|`description`|String|Segment description.|Optional|55.0|
|`developerName`|String|Segment developer name.|Required for creating a segment<br/>Not supported for updating a segment|55.0|
|`displayName`|String|Segment display name.|Optional|57.0|
|`includeDbt`|[`ConnectApi.​CdpSegment​DbtInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-segment-dbt.md)|Segment data build tool.|Required|55.0|
|`publishSchedule`|[`ConnectApi.​PublishSchedule`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishschedule)|Publish refresh schedule. Values are:<ul><li>`One`—Refreshes every hour. Used to rapidly publish UI and DBT-based segments.</li><li>`Four`—Refreshes every four hours. Used to rapidly publish UI and DBT-based segments.</li><li>`Twelve`—Refreshes every twelve hours.</li><li>`TwentyFour`—Refreshes every twenty-four hours.</li></ul>|Optional|55.0|
|`publishSchedule​EndDate`|String|Date indicating the end of the publish schedule.|Optional if `publishSchedule` isn’t specified|55.0|
|`publishSchedule​StartDateTime`|String|Datetime indicating the start of the publish schedule.|Optional if `publishSchedule` isn’t specified|55.0|
|`segmentOnApiName`|String|API name of the SegmentOn entity.|Optional|57.0|
|`segmentType`|[`ConnectApi.​SegmentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisegmenttype)|Type of segment. Value is:<ul><li>`Dbt`—Data build tool</li></ul>After a segment is created, the segment type can’t be changed.|Required for creating a segment<br/>Not supported for updating a segment|55.0|

