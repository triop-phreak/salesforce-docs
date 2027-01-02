---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ff940d85f36bd735fa072e411d2ec2be8a85e6da9fd58778eb607c0f8940600
title: ConnectApi.CdpQueryOutputV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-query-output-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-output-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c06b48bbe0f9985aa5c1849074fa3fd46310049fcc1e8036a3ea5b71386cbd82
products:
  - Salesforce Platform
---

# ConnectApi.CdpQueryOutputV2

Query output for the V2 API.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`data`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpQueryV2Row`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-v2-row.md)> (in version 55.0 and later)<br/>[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<Object> (version 54.0 only)|Result data set.|54.0|
|`done`|Boolean|Specifies whether the query is done (`true`) or not (`false`).|54.0|
|`endTime`|String|Query end time.|54.0|
|`metadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​CdpQuery​MetadataItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-metadata-item.md)> (version 55.0 and later)<br/>[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object> (version 54.0 only)|Result metadata set.|54.0|
|`nextBatchId`|String|Next batch ID.<br/>Use this property as the _nextBatchId_ parameter in the [`nextBatchAnsiSqlV2(nextBatchId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-cdpquery-static-methods.md#nextbatchansisqlv2nextbatchid) method to get the next batch of data.|54.0|
|`queryId`|String|Query ID.|54.0|
|`rowCount`|Integer|Number of rows in the result data set.|54.0|
|`startTime`|String|Query start time.|54.0|

**See Also**  


-   [queryAnsiSqlV2(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryansisqlv2input)
-   [queryAnsiSqlV2(input, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryansisqlv2input-dataspace)
-   [nextBatchAnsiSqlV2(nextBatchId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#nextbatchansisqlv2nextbatchid)
-   [nextBatchAnsiSqlV2(nextBatchId, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#nextbatchansisqlv2nextbatchid-dataspace)

