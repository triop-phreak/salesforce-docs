---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4612fb192bacec68f411a7a79ae248be5c8d0fe3d899bd0b04b7191b0d641e2b
title: ConnectApi.CdpSegmentMemberOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-segment-member-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-member-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aedd9ac94bd82c88b0d02ba21114d10c012e94171b7d03836c5547d2ba6ca4d6
products:
  - Salesforce Platform
---

# ConnectApi.CdpSegmentMemberOutput

Data 360 segment member output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`data`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpSegment​MemberRowOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-member-row-output.md)>|Result data set.|58.0|
|`endTime`|Datetime|Query end time.|58.0|
|`filter`|String|Filter information for the query.|58.0|
|`limit`|Integer|Batch size information.|58.0|
|`nextPageUrl`|String|URL for the next page.|58.0|
|`offSet`|Integer|Offset information.|58.0|
|`orderBy`|String|Order by information.|58.0|
|`rowCount`|Integer|Total row count.|58.0|
|`startTime`|Datetime|Query start time.|58.0|
|`totalCount`|Integer|Total count of records.|58.0|

