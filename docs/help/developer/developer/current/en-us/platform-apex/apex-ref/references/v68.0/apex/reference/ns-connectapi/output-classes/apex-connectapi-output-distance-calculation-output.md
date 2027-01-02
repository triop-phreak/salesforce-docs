---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72f485477907f63cd04127af048200d5b8cc5e38d691a4a6c895624fce684279
title: ConnectApi.DistanceCalculationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-distance-calculation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distance-calculation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b842327528abcd892834b1b5ceab42f3328645b8ec071f477dc04f50f6826c2f
products:
  - Salesforce Platform
---

# ConnectApi.DistanceCalculationOutputRepresentation

Shipping distance data for a set of inventory locations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`averageDistance`|Double|The average distance from the locations to the order recipient.|51.0|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​LocationOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-location-output.md)>|The list of locations and their distances to the order recipient.|51.0|
|`rank`|Integer|This result’s rank among all results by average distance to the order recipient.|51.0|

