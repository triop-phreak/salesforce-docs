---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d29d45c2921ff2f484dc1290ff5db1ce646e5d5c49e7c20741cd1b38bb2f51e7
title: ConnectApi.RankAverageDistanceOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-rank-average-distance-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rank-average-distance-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d52dcbf3b8aeaecb0912d22dca717a8b3f773a010a6a2f721f95d4d7a6b01f83
products:
  - Salesforce Platform
---

# ConnectApi.RankAverageDistanceOutputRepresentation

The results of calculating the average distances from sets of inventory locations to an order recipient.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`distanceUnit`|String|The specified unit of distance (miles or kilometers).|51.0|
|`results`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AverageDistanceResult​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-average-distance-result-output.md)>|The results of the shipping distance calculations.|51.0|

