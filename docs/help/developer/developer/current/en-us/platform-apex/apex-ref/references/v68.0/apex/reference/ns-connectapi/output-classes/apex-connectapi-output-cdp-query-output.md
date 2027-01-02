---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75637401b924a79f81b40001489e099cfc43fe42ff860ab0fd1a0cd5bd2c5ebd
title: ConnectApi.CdpQueryOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-query-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988f7343057891cb87ed0e8a040bc022ae1a02734053b72ec8cf7c043df39554
products:
  - Salesforce Platform
---

# ConnectApi.CdpQueryOutput

Query result.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`data`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<Object>|Result data set.|52.0|
|`done`|Boolean|Specifies whether the query is done (`true`) or not (`false`).|52.0|
|`endTime`|String|Query end time.|52.0|
|`metadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Result metadata set.|52.0|
|`queryId`|String|Query ID.|52.0|
|`rowCount`|Integer|Number of rows in the result data set.|52.0|
|`startTime`|String|Query start time.|52.0|

**See Also**  


-   [getDataGraphData(dataGraphEntityName, id)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatadatagraphentityname-id)
-   [getDataGraphData(dataGraphEntityName, id, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatadatagraphentityname-id-dataspace)
-   [getDataGraphData(dataGraphEntityName, id, live)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatadatagraphentityname-id-live)
-   [getDataGraphData(dataGraphEntityName, id, dataspace, live)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatadatagraphentityname-id-dataspace-live)
-   [getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys)
-   [getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys-dataspace)
-   [getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace, noCache)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys-dataspace-nocache)
-   [queryANSISql(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryansisqlinput)
-   [queryANSISql(input, batchSize, offset, orderby)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryansisqlinput-batchsize-offset-orderby)
-   [queryANSISql(input, batchSize, offset, orderby, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryansisqlinput-batchsize-offset-orderby-dataspace)
-   [queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset)
-   [queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset-timegranularity)
-   [queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset-timegranularity-dataspace)
-   [queryProfileApi(dataModelName, filters, fields, batchSize, offset, orderby)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-filters-fields-batchsize-offset-orderby)
-   [queryProfileApi(dataModelName, id, searchKey, filters, fields, batchSize, offset, orderby)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-id-searchkey-filters-fields-batchsize-offset-orderby)
-   [queryProfileApi(dataModelName, id, childDataModelName, searchKey, filters, fields, batchSize, offset, orderby)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-id-childdatamodelname-searchkey-filters-fields-batchsize-offset-orderby)
-   [queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby)
-   [queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby-timegranularity)
-   [queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby-timegranularity-dataspace)

