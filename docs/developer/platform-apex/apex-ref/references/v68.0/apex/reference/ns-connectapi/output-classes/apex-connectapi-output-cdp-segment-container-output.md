---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81d22728b70d8df72cc029336843b2ff6eb2431e217c573f3b077f7ac26908d6
title: ConnectApi.CdpSegmentContainerOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-segment-container-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-container-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f725a7f6e5dad6c986cf925d90d30fb84989d5752fe14a187468637c8708f27
products:
  - Salesforce Platform
---

# ConnectApi.CdpSegmentContainerOutput

Segment container.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`batchSize`|Integer|Number of items returned.|56.0|
|`offset`|Integer|Number of rows skipped before returning results.|56.0|
|`orderByExpression`|String|Expression indicating how results are ordered.|56.0|
|`segments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpSegmentOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-output.md)>|List of segments.|55.0|

**See Also**  


-   [getSegment(segmentApiName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentsegmentapiname)
-   [getSegmentById(segmentId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentbyidsegmentid)
-   [getSegments()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegments)
-   [getSegmentsPaginated(batchSize, offset, orderBy)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentspaginatedbatchsize-offset-orderby)
-   [getSegmentsPaginated(batchSize, offset, orderBy, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentspaginatedbatchsize-offset-orderby-dataspace)
-   [getSegmentsFilteredPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentsfilteredpaginatedbatchsize-offset-orderby-filters)
-   [getSegmentsFilteredPaginated(batchSize, offset, orderBy, dataspace, filters)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md#getsegmentsfilteredpaginatedbatchsize-offset-orderby-dataspace-filters)

