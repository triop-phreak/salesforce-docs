---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4078217b35c635eeca9ecf0624a9138933a509220c74996c1cc41293a09fec6d
title: ConnectApi.CdpQueryMetadataEntitiesOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-query-metadata-entities-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-metadata-entities-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8840623c65a3dcec52cf4bce7577b97feade733a9ee4e3624c17fa1640b6acb8
products:
  - Salesforce Platform
---

# ConnectApi.CdpQueryMetadataEntitiesOutput

Represents a list of metadata entities.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`done`|Boolean|Indicates whether all metadata entities have been retrieved (`true`) or not (`false`).|66.0|
|`metadata`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryMetadataEntityOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-metadata-entity-output.md)>|List of metadata entities.|66.0|
|`nextBatchId`|String|ID for the next batch of metadata entities. Present only when done is `false`. When done is `true`, this field is omitted from the response.|66.0|

**See Also**  


-   [getMetadataEntities()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getmetadataentities)
-   [getMetadataEntities(entityCategory, entityType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getmetadataentitiesentitycategory-entitytype)
-   [getMetadataEntities(entityCategory, entityType, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getmetadataentitiesentitycategory-entitytype-dataspace)

