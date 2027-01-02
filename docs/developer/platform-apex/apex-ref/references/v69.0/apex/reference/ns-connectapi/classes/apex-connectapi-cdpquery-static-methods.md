---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6476b162a6f0c3f0f14826b728d3e148322c38de7140e20b24dff76ffae4cfc
title: CdpQuery Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpquery-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df265a22fa7ab0b6c79b14a18d039b8e93674f01c3208d5d5042b9c44f8c8d96
products:
  - Salesforce Platform
---

# CdpQuery Class

Get Data 360 metadata and query data.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpQuery Methods

These methods are for `CdpQuery`. All methods are static.

-   **[getAllMetadata()](#getallmetadata)**  


    Get all metadata, including Calculated Insights, Engagement, Profile, and other objects, as well as their relationships to other objects.

-   **[getAllMetadata(entityType, entityCategory, entityName)](#getallmetadataentitytype-entitycategory-entityname)**  


    Get all metadata, filtering for entity type, category, and name.

-   **[getAllMetadata(entityType, entityCategory, entityName, dataspace)](#getallmetadataentitytype-entitycategory-entityname-dataspace)**  


    Get all metadata, filtering for entity type, category, name, and data space.

-   **[getDataGraphData(dataGraphEntityName, id)](#getdatagraphdatadatagraphentityname-id)**  


    Query a data graph in the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphData(dataGraphEntityName, id, dataspace)](#getdatagraphdatadatagraphentityname-id-dataspace)**  


    Query a data graph in a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphData(dataGraphEntityName, id, live)](#getdatagraphdatadatagraphentityname-id-live)**  


    Query a data graph by performing a live lookup in the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphData(dataGraphEntityName, id, dataspace, live)](#getdatagraphdatadatagraphentityname-id-dataspace-live)**  


    Query a data graph by performing a live lookup in a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys)](#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys)**  


    Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace)](#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys-dataspace)**  


    Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace, noCache)](#getdatagraphdatawithlookupkeysdatagraphentityname-lookupkeys-dataspace-nocache)**  


    Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from a specified data space. Get data from a standard or real-time data graph. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

-   **[getDataGraphMetadata()](#getdatagraphmetadata)**  


    Retrieve metadata from all data graphs in the default data space. Retrieves data from both standard and real-time data graphs.

-   **[getDataGraphMetadata(dataGraphEntityName)](#getdatagraphmetadatadatagraphentityname)**  


    Retrieve metadata from a specified data graph in the default data space. Retrieves data from both standard and real-time data graphs.

-   **[getDataGraphMetadata(dataGraphEntityName, dataspace)](#getdatagraphmetadatadatagraphentityname-dataspace)**  


    Retrieve metadata from a specified data graph in a specified data space. Retrieves data from both standard and real-time data graphs.

-   **[getInsightsMetadata()](#getinsightsmetadata)**  


    Get Insight metadata, including Calculated Insight objects, their dimensions and measures.

-   **[getInsightsMetadata(ciName)](#getinsightsmetadataciname)**  


    Get metadata for a Calculated Insight object. Metadata includes dimensions and measures.

-   **[getInsightsMetadata(ciName, dataspace)](#getinsightsmetadataciname-dataspace)**  


    Get metadata for a Calculated Insight object and specify the data space. Metadata includes dimensions and measures.

-   **[getMetadataEntities()](#getmetadataentities)**  


    Get a list of metadata entities and retrieve only essential fields to optimize performance at scale.

-   **[getMetadataEntities(entityCategory, entityType)](#getmetadataentitiesentitycategory-entitytype)**  


    Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category and type.

-   **[getMetadataEntities(entityCategory, entityType, dataspace)](#getmetadataentitiesentitycategory-entitytype-dataspace)**  


    Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category, type, and data space.

-   **[getProfileMetadata()](#getprofilemetadata)**  


    Get metadata for data model objects in the profile category, including Individual, Contact Point Email, Unified Individual, and Contact Point Address objects. Metadata includes the objects, their fields, and category.

-   **[getProfileMetadata(dataModelName)](#getprofilemetadatadatamodelname)**  


    Get metadata for a data model object in the profile category, such as Individual, Contact Point Email, Unified Individual, and Contact Point Address. Metadata includes the list of fields, data types, and indexes available for lookup.

-   **[getProfileMetadata(dataModelName, dataspace)](#getprofilemetadatadatamodelname-dataspace)**  


    Get metadata for a data model object in the profile category, such as Individual, Contact Point Email, Unified Individual, and Contact Point Address. Also, specify the data space. Metadata includes the list of fields, data types, and indexes available for lookup.

-   **[queryANSISql(input)](#queryansisqlinput)**  


    Synchronously query data across data model, lake, unified, and linked objects. This query returns up to 49,999 rows.

-   **[queryANSISql(input, batchSize, offset, orderby)](#queryansisqlinput-batchsize-offset-orderby)**  


    Synchronously query data across data model, lake, unified, and linked objects. Specify batch size, offset, and order of the results. This query returns up to 49,999 rows.

-   **[queryANSISql(input, batchSize, offset, orderby, dataspace)](#queryansisqlinput-batchsize-offset-orderby-dataspace)**  


    Synchronously query data across data model, lake, unified, and linked objects. Specify batch size, offset, order of the results, and data space. This query returns up to 49,999 rows.

-   **[queryAnsiSqlV2(input)](#queryansisqlv2input)**  


    Query data across data model, lake, unified, and linked objects.

-   **[queryAnsiSqlV2(input, dataspace)](#queryansisqlv2input-dataspace)**  


    Query data across data model, lake, unified, and linked objects. Also, specify the data space.

-   **[nextBatchAnsiSqlV2(nextBatchId)](#nextbatchansisqlv2nextbatchid)**  


    Get the next batch of data across data model, lake, unified, and linked objects.

-   **[nextBatchAnsiSqlV2(nextBatchId, dataspace)](#nextbatchansisqlv2nextbatchid-dataspace)**  


    Get the next batch of data across data model, lake, unified, and linked objects. Also, specify the data space.

-   **[querySql(input)](#querysqlinput)**  


    Submit an SQL query request for execution and retrieve the first chunk of data.

-   **[querySql(input, dataspace)](#querysqlinput-dataspace)**  


    Submit an SQL query request for execution and specify the data space.

-   **[querySql(input, workloadName, dataspace)](#querysqlinput-workloadname-dataspace)**  


    Submit an SQL query request for execution and specify the workload name and data space.

-   **[querySqlRows(queryId, offset, rowLimit)](#querysqlrowsqueryid-offset-rowlimit)**  


    Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Results are available for up to 24 hours.

-   **[querySqlRows(queryId, offset, rowLimit, omitSchema)](#querysqlrowsqueryid-offset-rowlimit-omitschema)**  


    Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify whether to include metadata in the response or not. Results are available for up to 24 hours.

-   **[querySqlRows(queryId, offset, rowLimit, dataspace)](#querysqlrowsqueryid-offset-rowlimit-dataspace)**  


    Get additional query results that weren’t returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the data space. Results are available for up to 24 hours.

-   **[querySqlRows(queryId, offset, rowLimit, omitSchema, dataspace)](#querysqlrowsqueryid-offset-rowlimit-omitschema-dataspace)**  


    Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the data space and whether or not to exclude metadata from the response. Results are available for up to 24 hours.

-   **[querySqlRows(queryId, offset, rowLimit, workloadName, dataspace)](#querysqlrowsqueryid-offset-rowlimit-workloadname-dataspace)**  


    Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the workload name and data space. Results are available for up to 24 hours.

-   **[querySqlRows(queryId, offset, rowLimit, omitSchema, workloadName, dataspace)](#querysqlrowsqueryid-offset-rowlimit-omitschema-workloadname-dataspace)**  


    Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the workload name, data space, and whether or not to exclude metadata from the response. Results are available for up to 24 hours.

-   **[cancelQuerySql(queryId)](#cancelquerysqlqueryid)**  


    Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption.

-   **[cancelQuerySql(queryId, dataspace)](#cancelquerysqlqueryid-dataspace)**  


    Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption. Specify the data space.

-   **[cancelQuerySql(queryId, workloadName, dataspace)](#cancelquerysqlqueryid-workloadname-dataspace)**  


    Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption. Specify the data space and workload name.

-   **[querySqlStatus(queryId)](#querysqlstatusqueryid)**  


    Get the status of an SQL query request. Results are available for up to 24 hours.

-   **[querySqlStatus(queryId, waitTimeMs)](#querysqlstatusqueryid-waittimems)**  


    Get the status of an SQL query request and specify the time to wait before returning the response. Results are available for up to 24 hours.

-   **[querySqlStatus(queryId, dataspace)](#querysqlstatusqueryid-dataspace)**  


    Get the status of an SQL query request and specify the data space. Results are available for up to 24 hours.

-   **[querySqlStatus(queryId, dataspace, waitTimeMs)](#querysqlstatusqueryid-dataspace-waittimems)**  


    Get the status of an SQL query request. Specify the data space and time to wait before returning the response. Results are available for up to 24 hours.

-   **[querySqlStatus(queryId, workloadName, dataspace)](#querysqlstatusqueryid-workloadname-dataspace)**  


    Get the status of an SQL query request. Specify the workload name and data space. Results are available for up to 24 hours.

-   **[querySqlStatus(queryId, workloadName, dataspace, waitTimeMs)](#querysqlstatusqueryid-workloadname-dataspace-waittimems)**  


    Get the status of an SQL query request. Specify the workload name, data space, and time to wait before returning the response. Results are available for up to 24 hours.

-   **[queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset)](#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset)**  


    Query a Calculated Insight object.

-   **[queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity)](#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset-timegranularity)**  


    Query a Calculated Insight object within a specified time range.

-   **[queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity, dataspace)](#querycalculatedinsightsciname-dimensions-measures-orderby-filters-batchsize-offset-timegranularity-dataspace)**  


    Query a Calculated Insight object within a specified time range and specify the data space.

-   **[queryProfileApi(dataModelName, filters, fields, batchSize, offset, orderby)](#queryprofileapidatamodelname-filters-fields-batchsize-offset-orderby)**  


    Query a Profile data model object using filters.

-   **[queryProfileApi(dataModelName, id, searchKey, filters, fields, batchSize, offset, orderby)](#queryprofileapidatamodelname-id-searchkey-filters-fields-batchsize-offset-orderby)**  


    Query a Profile data model object using filters and a search key.

-   **[queryProfileApi(dataModelName, id, childDataModelName, searchKey, filters, fields, batchSize, offset, orderby)](#queryprofileapidatamodelname-id-childdatamodelname-searchkey-filters-fields-batchsize-offset-orderby)**  


    Query a Profile data model object and a child object using filters and a search key.

-   **[queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby)](#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby)**  


    Query a Profile data model object and a Calculated Insight object using filters and a search key.

-   **[queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity)](#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby-timegranularity)**  


    Query a Profile data model object and a Calculated Insight object using filters, a search key, and a time range.

-   **[queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity, dataspace)](#queryprofileapidatamodelname-id-ciname-searchkey-dimensions-measures-filters-fields-batchsize-offset-orderby-timegranularity-dataspace)**  


    Query a Profile data model object and a Calculated Insight object using filters, a search key, a time range, and a data space.

-   **[universalIdLookupBySourceId(entityName, dataSourceId, dataSourceObjectId, sourceRecordId)](#universalidlookupbysourceidentityname-datasourceid-datasourceobjectid-sourcerecordid)**  


    Look up objects by source ID.

-   **[universalIdLookupBySourceId(entityName, dataSourceId, dataSourceObjectId, sourceRecordId, dataspace)](#universalidlookupbysourceidentityname-datasourceid-datasourceobjectid-sourcerecordid-dataspace)**  


    Look up objects by source ID and specify the data space.


### `getAllMetadata()`

Get all metadata, including Calculated Insights, Engagement, Profile, and other objects, as well as their relationships to other objects.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getAllMetadata()`



#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getAllMetadata(entityType, entityCategory, entityName)`

Get all metadata, filtering for entity type, category, and name.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getAllMetadata(String entityType, String entityCategory, String entityName)`



#### Parameters

- _entityType_

    - : Type: String

      Type of metadata entity requested. Valid values are `DataLakeObject`, `DataModelObject`, and `CalculatedInsight`. If unspecified, all types are returned.

- _entityCategory_

    - : Type: String

      Category of the metadata entity. Valid values are `Profile`, `Engagement`, and `Related`. If unspecified, all category entities are returned.

- _entityName_

    - : Type: String

      Metadata name of the entity, for example `UnifiedIndividual__dlm`. If unspecified, a complete list of entities is returned.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getAllMetadata(entityType, entityCategory, entityName, dataspace)`

Get all metadata, filtering for entity type, category, name, and data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getAllMetadata(String entityType, String entityCategory, String entityName, String dataspace)`



#### Parameters

- _entityType_

    - : Type: String

      Type of metadata entity requested. Valid values are `DataLakeObject`, `DataModelObject`, and `CalculatedInsight`. If unspecified, all types are returned.

- _entityCategory_

    - : Type: String

      Category of the metadata entity. Valid values are `Profile`, `Engagement`, and `Related`. If unspecified, all category entities are returned.

- _entityName_

    - : Type: String

      Metadata name of the entity, for example `UnifiedIndividual__dlm`. If unspecified, a complete list of entities is returned.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getDataGraphData(dataGraphEntityName, id)`

Query a data graph in the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphData(String dataGraphEntityName, String id)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _id_

    - : Type: String

      Record ID to query for. The ID is matched against the primary key field of the primary Data Model Object (DMO) in the data graph.

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphData(dataGraphEntityName, id, dataspace)`

Query a data graph in a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphData(String dataGraphEntityName, String id, String dataspace)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _id_

    - : Type: String

      Record ID to query for. The ID is matched against the primary key field of the primary Data Model Object (DMO) in the data graph.

- _dataspace_

    - : Type: String

      Name of the data space in which to query the data graph.

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphData(dataGraphEntityName, id, live)`

Query a data graph by performing a live lookup in the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphData(String dataGraphEntityName, String id, Boolean live)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _id_

    - : Type: String

      Record ID to query for. The ID is matched against the primary key field of the primary Data Model Object (DMO) in the data graph.

- _live_

    - : Type: Boolean

      Indicates whether live lookup for the data graph is enabled (`true`) or not (`false`). With live lookup, the Query Service does not query the data graph itself. It instead queries the data graph's metadata to return data that is guaranteed to be fresh. The response mimics the structure of the regular JSON-formatted response for the data graph. You can use live lookup on any data graph, regardless of the complexity of its structure.

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphData(dataGraphEntityName, id, dataspace, live)`

Query a data graph by performing a live lookup in a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphData(String dataGraphEntityName, String id, String dataspace, Boolean live)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _id_

    - : Type: String

      Record ID to query for. The ID is matched against the primary key field of the primary Data Model Object (DMO) in the data graph.

- _dataspace_

    - : Type: String

      Name of the data space in which to query the data graph.

- _live_

    - : Type: Boolean

      Indicates whether live lookup for the data graph is enabled (`true`) or not (`false`). With live lookup, the Query Service does not query the data graph itself. It instead queries the data graph's metadata to return data that is guaranteed to be fresh. The response mimics the structure of the regular JSON-formatted response for the data graph. You can use live lookup on any data graph, regardless of the complexity of its structure.

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys)`

Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from the default data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphDataWithLookupKeys(String dataGraphEntityName, String lookupKeys)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _lookupKeys_

    - : Type: String

      Lookup key and value to search on. Specify one of these key-value pairs:

      -   The primary key of the primary DMO, for example, `lookupKeys=[id__c=def]`
      -   The primary key of the Individual linked DMO, for example, `lookupKeys=[IndividualLink__dlm.SourceRecordId__c=1111111]`

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace)`

Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from a specified data space. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphDataWithLookupKeys(String dataGraphEntityName, String lookupKeys, String dataspace)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _lookupKeys_

    - : Type: String

      Lookup key and value to search on. Specify one of these key-value pairs:

      -   The primary key of the primary DMO, for example, `lookupKeys=[id__c=def]`
      -   The primary key of the Individual linked DMO, for example, `lookupKeys=[IndividualLink__dlm.SourceRecordId__c=1111111]`

- _dataspace_

    - : Type: String

      Name of the data space in which to query the data graph.

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphDataWithLookupKeys(dataGraphEntityName, lookupKeys, dataspace, noCache)`

Query a data graph by the primary key of either the primary Data Model Object (DMO) or the Individual linked DMO. Get the data from a specified data space. Get data from a standard or real-time data graph. For real-time data graphs, the method attempts to retrieve data from the real-time data graph but falls back to the standard data graph if the real-time data graph is unavailable.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput getDataGraphDataWithLookupKeys(String dataGraphEntityName, String lookupKeys, String dataspace, Boolean noCache)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _lookupKeys_

    - : Type: String

      Lookup key and value to search on. Specify one of these key-value pairs:

      -   The primary key of the primary DMO, for example, `lookupKeys=[id__c=def]`
      -   The primary key of the Individual linked DMO, for example, `lookupKeys=[IndividualLink__dlm.SourceRecordId__c=1111111]`

- _dataspace_

    - : Type: String

      Name of the data space in which to query the data graph.

- _noCache_

    - : Type: Boolean

      Indicates whether to read data from the standard, non-real-time data graph (`true`) or the real-time data graph (`false`).

#### Return Value

Type: [ `ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `getDataGraphMetadata()`

Retrieve metadata from all data graphs in the default data space. Retrieves data from both standard and real-time data graphs.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpDgMetadata getDataGraphMetadata()`



#### Return Value

Type: [ `ConnectApi.CdpDgMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-dg-metadata.md)

### `getDataGraphMetadata(dataGraphEntityName)`

Retrieve metadata from a specified data graph in the default data space. Retrieves data from both standard and real-time data graphs.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpDgMetadata getDataGraphMetadata(String dataGraphEntityName)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

#### Return Value

Type: [ `ConnectApi.CdpDgMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-dg-metadata.md)

### `getDataGraphMetadata(dataGraphEntityName, dataspace)`

Retrieve metadata from a specified data graph in a specified data space. Retrieves data from both standard and real-time data graphs.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpDgMetadata getDataGraphMetadata(String dataGraphEntityName, String dataspace)`



#### Parameters

- _dataGraphEntityName_

    - : Type: String

      API name of the data graph to query.

- _dataspace_

    - : Type: String

      Name of the data space in which to query the data graph.

#### Return Value

Type: [ `ConnectApi.CdpDgMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-dg-metadata.md)

### `getInsightsMetadata()`

Get Insight metadata, including Calculated Insight objects, their dimensions and measures.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getInsightsMetadata()`



#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getInsightsMetadata(ciName)`

Get metadata for a Calculated Insight object. Metadata includes dimensions and measures.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getInsightsMetadata(String ciName)`



#### Parameters

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getInsightsMetadata(ciName, dataspace)`

Get metadata for a Calculated Insight object and specify the data space. Metadata includes dimensions and measures.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getInsightsMetadata(String ciName, String dataspace)`



#### Parameters

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getMetadataEntities()`

Get a list of metadata entities and retrieve only essential fields to optimize performance at scale.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataEntitiesOutput getMetadataEntities()`



#### Return Value

Type: [`ConnectApi.CdpQueryMetadataEntitiesOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-entities-output.md)

#### Example


```apex
// Initial query
ConnectApi.MetadataEntityCollectionRepresentation entityCollection = ConnectApi.CdpQuery.getMetadataEntities();

// Process the batch
System.debug('Processing initial batch:');
System.debug(entities);
processEntitiesBatch(entities);

// Process individual entity details
for (ConnectApi.MetadataEntityRepresentation entity : entityCollection.metadata) {
    System.debug('Entity details');
    System.debug('Name: ' + entity.name);
    System.debug('Display Name: ' + entity.displayName);
    System.debug('Type: ' + entity.type);
    System.debug('Category: ' + entity.category);
    
    // Optional: Add specific processing based on entity category
    switch on entity.category {
        when 'Profile' {
            System.debug('Found Profile entity: ' + entity.displayName);
        }
        when 'Engagement' {
            System.debug('Found Engagement entity: ' + entity.displayName);
        }
        when 'Related' {
            System.debug('Found Related entity: ' + entity.displayName);
        }
        when else {
            System.debug('Other entity type: ' + entity.category);
        }
    }
}
```

### `getMetadataEntities(entityCategory, entityType)`

Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category and type.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataEntitiesOutput getMetadataEntities(String entityCategory, String entityType)`



#### Parameters

- _entityCategory_

    - : Type: String

      Category of the metadata entity. Supported values are:

      -   `Activation_Audience`
      -   `CG_Audience`
      -   `Content`
      -   `Directory_Table`
      -   `Engagement`
      -   `Profile`
      -   `Related`
      -   `Segment_Membership`
      -   `Vector_Embedding`

- _entityType_

    - : Type: String

      Type of metadata entity. Supported values are:

      -   `Calculated_Insight`
      -   `DataLakeObject`
      -   `DataModelObject`

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataEntitiesOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-entities-output.md)

#### Example


```apex
ConnectApi.MetadataEntityCollectionRepresentation entities = ConnectApi.CdpQuery.getMetadataEntities('Profile', 'DataModelObject');
System.debug(entities);

System.debug(entities.metadata);
System.debug(entities.done);
System.debug(entities.nextBatchId);
```

### `getMetadataEntities(entityCategory, entityType, dataspace)`

Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category, type, and data space.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataEntitiesOutput getMetadataEntities(String entityCategory, String entityType, String dataspace)`



#### Parameters

- _entityCategory_

    - : Type: String

      Category of the metadata entity. Supported values are:

      -   `Activation_Audience`
      -   `CG_Audience`
      -   `Content`
      -   `Directory_Table`
      -   `Engagement`
      -   `Profile`
      -   `Related`
      -   `Segment_Membership`
      -   `Vector_Embedding`

- _entityType_

    - : Type: String

      Type of metadata entity. Supported values are:

      -   `Calculated_Insight`
      -   `DataLakeObject`
      -   `DataModelObject`

- _dataspace_

    - : Type: String

      Name of the data space in which to query the metadata entities.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataEntitiesOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-entities-output.md)

#### Example


```apex
ConnectApi.MetadataEntityCollectionRepresentation entities = ConnectApi.CdpQuery.getMetadataEntities('Profile', 'DataModelObject', 'default');
System.debug(entities);

System.debug(entities.metadata);
System.debug(entities.done);
System.debug(entities.nextBatchId);
```

### `getProfileMetadata()`

Get metadata for data model objects in the profile category, including Individual, Contact Point Email, Unified Individual, and Contact Point Address objects. Metadata includes the objects, their fields, and category.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getProfileMetadata()`



#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getProfileMetadata(dataModelName)`

Get metadata for a data model object in the profile category, such as Individual, Contact Point Email, Unified Individual, and Contact Point Address. Metadata includes the list of fields, data types, and indexes available for lookup.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getProfileMetadata(String dataModelName)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `getProfileMetadata(dataModelName, dataspace)`

Get metadata for a data model object in the profile category, such as Individual, Contact Point Email, Unified Individual, and Contact Point Address. Also, specify the data space. Metadata includes the list of fields, data types, and indexes available for lookup.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryMetadataOutput getProfileMetadata(String dataModelName, String dataspace)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryMetadataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-metadata-output.md)

### `queryANSISql(input)`

Synchronously query data across data model, lake, unified, and linked objects. This query returns up to 49,999 rows.

**note:** A newer version of the Query API is available. We recommend using [`queryAnsiSqlV2(input)`](#queryansisqlv2input) and [`nextBatchAnsiSqlV2(nextBatchId)`](#nextbatchansisqlv2nextbatchid) to take advantage of subsequent requests and larger response sizes.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryANSISql(ConnectApi.CdpQueryInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpQueryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-query.md)

      A `ConnectApi.CdpQueryInput` body with the SQL query.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryANSISql(input, batchSize, offset, orderby)`

Synchronously query data across data model, lake, unified, and linked objects. Specify batch size, offset, and order of the results. This query returns up to 49,999 rows.

**note:** A newer version of the Query API is available. We recommend using [`queryAnsiSqlV2(input)`](#queryansisqlv2input) and [`nextBatchAnsiSqlV2(nextBatchId)`](#nextbatchansisqlv2nextbatchid) to take advantage of subsequent requests and larger response sizes.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryANSISql(ConnectApi.CdpQueryInput input, Integer batchSize, Integer offset, String orderby)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpQueryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-query.md)

      A `ConnectApi.CdpQueryInput` body with the SQL query.

- _batchSize_

    - : Type: Integer

      Number of records to return. Values are from `1`-`49999`. The default value is `49999`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. The sum of _offset_ and _batchSize_ must be less than `2147483647`. The default value is `0`.

- _orderby_

    - : Type: String

      Comma-separated values to sort the results in ascending or descending order, for example, `GenderId__c ASC,Occupation__c DESC`.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryANSISql(input, batchSize, offset, orderby, dataspace)`

Synchronously query data across data model, lake, unified, and linked objects. Specify batch size, offset, order of the results, and data space. This query returns up to 49,999 rows.

**note:** A newer version of the Query API is available. We recommend using [`queryAnsiSqlV2(input)`](#queryansisqlv2input) and [`nextBatchAnsiSqlV2(nextBatchId)`](#nextbatchansisqlv2nextbatchid) to take advantage of subsequent requests and larger response sizes.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryANSISql(ConnectApi.CdpQueryInput input, Integer batchSize, Integer offset, String orderby, String dataspace)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpQueryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-query.md)

      A `ConnectApi.CdpQueryInput` body with the SQL query.

- _batchSize_

    - : Type: Integer

      Number of records to return. Values are from `1`-`49999`. The default value is `49999`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. The sum of _offset_ and _batchSize_ must be less than `2147483647`. The default value is `0`.

- _orderby_

    - : Type: String

      Comma-separated values to sort the results in ascending or descending order, for example, `GenderId__c ASC,Occupation__c DESC`.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryAnsiSqlV2(input)`

Query data across data model, lake, unified, and linked objects.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutputV2 queryAnsiSqlV2(ConnectApi.CdpQueryInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpQueryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-query.md)

      A `ConnectApi.CdpQueryInput` body with the SQL query.

#### Return Value

Type: [`ConnectApi.CdpQueryOutputV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output-v2.md)

#### Usage

Use the `nextBatchId` in the `ConnectApi.CdpQueryOutputV2` output class as the _nextBatchId_ parameter in the [`nextBatchAnsiSqlV2(nextBatchId)`](#nextbatchansisqlv2nextbatchid) method to continue getting batches of data for up to an hour.

### `queryAnsiSqlV2(input, dataspace)`

Query data across data model, lake, unified, and linked objects. Also, specify the data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutputV2 queryAnsiSqlV2(ConnectApi.CdpQueryInput input, String dataspace)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpQueryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-query.md)

      A `ConnectApi.CdpQueryInput` body with the SQL query.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryOutputV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output-v2.md)

#### Usage

Use the `nextBatchId` in the `ConnectApi.CdpQueryOutputV2` output class as the _nextBatchId_ parameter in the [`nextBatchAnsiSqlV2(nextBatchId)`](#nextbatchansisqlv2nextbatchid) method to continue getting batches of data for up to an hour.

### `nextBatchAnsiSqlV2(nextBatchId)`

Get the next batch of data across data model, lake, unified, and linked objects.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutputV2 nextBatchAnsiSqlV2(String nextBatchId)`



#### Parameters

- _nextBatchId_

    - : Type: String

      ID of the next batch. See the Usage section for more information.

#### Return Value

Type: [`ConnectApi.CdpQueryOutputV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output-v2.md)

#### Usage

Initially, use the [`queryAnsiSqlV2(input)`](#queryansisqlv2input) method to query up to 8 MB of data. Use the `nextBatchId` from the `ConnectApi.CdpQueryOutputV2` output class as the _nextBatchId_ parameter in this method to get the next batch of data. You can continue using subsequent next batch IDs for up to an hour.

### `nextBatchAnsiSqlV2(nextBatchId, dataspace)`

Get the next batch of data across data model, lake, unified, and linked objects. Also, specify the data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutputV2 nextBatchAnsiSqlV2(String nextBatchId, String dataspace)`



#### Parameters

- _nextBatchId_

    - : Type: String

      ID of the next batch. See the Usage section for more information.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryOutputV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output-v2.md)

#### Usage

Initially, use the [`queryAnsiSqlV2(input)`](#queryansisqlv2input) method to query up to 8 MB of data. Use the `nextBatchId` from the `ConnectApi.CdpQueryOutputV2` output class as the _nextBatchId_ parameter in this method to get the next batch of data. You can continue using subsequent next batch IDs for up to an hour.

### `querySql(input)`

Submit an SQL query request for execution and retrieve the first chunk of data.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlOutput querySql(ConnectApi.QuerySqlInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.QuerySqlInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-query-sql.md)

      Input representation for an SQL query.

#### Return Value

Type: [`ConnectApi.QuerySqlOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

To get started with writing queries, see [Write a Simple Query](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/write-simple-query.html). For more information about creating SQL statements, see [Data 360 SQL Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/syntax.html).

#### Example

Submit a query, check its status, then retrieve and process data in chunks until all results are fetched:


```apex
ConnectApi.QuerySqlInput query = new ConnectApi.QuerySqlInput();
query.sql = 'SELECT street_address__c FROM test__dll limit 200000';

Integer numProcessed = 0;
Long startTime = System.currentTimeMillis();
System.debug('Query execution started at: ' + startTime);

ConnectApi.QuerySqlOutput queryOutput = ConnectApi.CdpQuery.querySql(query, 'sample_workload', 'default');
ConnectApi.QuerySqlStatus status = queryOutput.status;

// Process chunks as they become available
while(status.completionStatus != ConnectApi.QuerySqlStatusEnum.FINISHED || numProcessed < status.rowCount) {
    
    // If we have unprocessed rows available, fetch and process them
    if (status.rowCount > numProcessed) {
        ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(status.queryId, numProcessed, 10000, 'sample_workload', 'default');
        
        // Process this chunk - inline max length calculation
        Integer maxLength = 0;
        for (ConnectApi.QuerySqlRow rowObj : pageOutput.dataRows) {
            String streetAddress = (String) rowObj.row[0];
            if (streetAddress.length() > maxLength) {
                maxLength = streetAddress.length();
            }
        }
        
        System.debug('Chunk - Rows: ' + pageOutput.dataRows.size() + ', Max street_address length: ' + maxLength);
        numProcessed += pageOutput.dataRows.size();
        
    } else if (status.completionStatus != ConnectApi.QuerySqlStatusEnum.FINISHED) {
        // No new rows available yet, wait a bit before checking status again
        System.debug('Query in progress. Total rows available: ' + status.rowCount + ', Processed: ' + numProcessed);
        
        // Small delay to avoid excessive polling (adjust as needed)
        // Note: In Apex, we can't use Thread.sleep(), so we'll just continue to next iteration
    }
    
    // Update status if query is still running
    if (status.completionStatus != ConnectApi.QuerySqlStatusEnum.FINISHED) {
        status = ConnectApi.CdpQuery.querySqlStatus(status.queryId, 'sample_workload', 'default');
    }
}

Long completionTime = System.currentTimeMillis();
System.debug('Query and processing completed at: ' + completionTime + ', Total time: ' + (completionTime - startTime) + ' ms');
System.debug('Total rows processed: ' + numProcessed + ' out of ' + status.rowCount + ' total rows'); 
```

### `querySql(input, dataspace)`

Submit an SQL query request for execution and specify the data space.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlOutput querySql(ConnectApi.QuerySqlInput input, String dataspace)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.QuerySqlInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-query-sql.md)

      Input representation for an SQL query.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

To get started with writing queries, see [Write a Simple Query](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/write-simple-query.html). For more information about creating SQL statements, see [Data 360 SQL Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/syntax.html).

#### Example

Submit a query with a data space:


```apex
ConnectApi.QuerySqlInput input = new ConnectApi.QuerySqlInput();
input.sql = 'select * from "passenger2__dll"';
        
ConnectApi.QuerySqlOutput output = ConnectApi.CdpQuery.querySql(input, 'default');
System.debug(output);
        
System.debug(output.dataRows);
System.debug(output.metadata);
System.debug(output.status);
System.debug(output.returnedRows);
```

### `querySql(input, workloadName, dataspace)`

Submit an SQL query request for execution and specify the workload name and data space.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlOutput querySql(ConnectApi.QuerySqlInput input, String workloadName, String dataspace)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.QuerySqlInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-query-sql.md)

      Input representation for an SQL query.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

To get started with writing queries, see [Write a Simple Query](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/write-simple-query.html). For more information about creating SQL statements, see [Data 360 SQL Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/syntax.html).

#### Example

Submit a query with a data space and workload name:


```apex
ConnectApi.QuerySqlInput input = new ConnectApi.QuerySqlInput();
input.sql = 'select * from "passenger2__dll"';

ConnectApi.QuerySqlOutput output = ConnectApi.CdpQuery.querySql(input, 'workloadName', 'default');
System.debug(output);

System.debug(output.dataRows);
System.debug(output.metadata);
System.debug(output.status);
System.debug(output.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit)`

Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-page.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset and row limit:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200);
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit, omitSchema)`

Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify whether to include metadata in the response or not. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit, Boolean omitSchema)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

- _omitSchema_

    - : Type: Boolean

      Indicates whether to exclude metadata from the response (`true`) or not (`false`). Omitting the schema reduces the amount of data returned and improves performance.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset, a row limit, and omitting the schema:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200, true);
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit, dataspace)`

Get additional query results that weren’t returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the data space. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset, row limit, and data space:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200, 'default');
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit, omitSchema, dataspace)`

Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the data space and whether or not to exclude metadata from the response. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit, Boolean omitSchema, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

- _omitSchema_

    - : Type: Boolean

      Indicates whether to exclude metadata from the response (`true`) or not (`false`). Omitting the schema reduces the amount of data returned and improves performance.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset, row limit, data space, and omitting the schema:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200, true, 'default');
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit, workloadName, dataspace)`

Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the workload name and data space. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit, String workloadName, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset, row limit, workload name, and data space:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200, 'workloadName', 'default');
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `querySqlRows(queryId, offset, rowLimit, omitSchema, workloadName, dataspace)`

Get additional query results that weren't returned in the initial request. Paginate through existing query results by specifying the offset and row limit. Also, specify the workload name, data space, and whether or not to exclude metadata from the response. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlPageOutput querySqlRows(String queryId, Long offset, Long rowLimit, Boolean omitSchema, String workloadName, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID from the initial query to retrieve more results, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _offset_

    - : Type: Long

      Row number to start with when retrieving the next chunk of query results. Value must be less than the total number of available rows. If unspecified, no rows are skipped.

- _rowLimit_

    - : Type: Long

      Maximum number of rows to include in the response. The actual number of rows returned may be lower than the requested value if fewer are available or if the result set exceeds internal system size limits. Value must be greater than `0`.

- _omitSchema_

    - : Type: Boolean

      Indicates whether to exclude metadata from the response (`true`) or not (`false`). Omitting the schema reduces the amount of data returned and improves performance.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlPageOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Query additional rows with an offset, row limit, workload name, data space, and omitting the schema:


```apex
ConnectApi.QuerySqlPageOutput pageOutput = ConnectApi.CdpQuery.querySqlRows(output.status.queryId, 100, 200, true, 'workloadName', 'default');
System.debug(pageOutput);
System.debug(pageOutput.dataRows);
System.debug(pageOutput.metadata);
System.debug(pageOutput.returnedRows);
```

### `cancelQuerySql(queryId)`

Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static Void cancelQuerySql(String queryId)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to cancel, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

#### Return Value

Type: Void

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Cancel a query:


```apex
ConnectApi.CdpQuery.cancelQuerySql(output.status.queryId);
System.debug('done');
```

### `cancelQuerySql(queryId, dataspace)`

Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption. Specify the data space.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static Void cancelQuerySql(String queryId, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to cancel, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: Void

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Cancel a query with a data space:


```apex
ConnectApi.CdpQuery.cancelQuerySql(output.status.queryId, 'default');
System.debug('done');
```

### `cancelQuerySql(queryId, workloadName, dataspace)`

Delete the specified query and terminate long-running queries that are no longer needed to manage resource consumption. Specify the data space and workload name.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static Void cancelQuerySql(String queryId, String workloadName, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to cancel, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: Void

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Cancel a query with a workload name and data space:


```apex
ConnectApi.CdpQuery.cancelQuerySql(output.status.queryId, 'workloadName', 'default');
System.debug('done');
```

### `querySqlStatus(queryId)`

Get the status of an SQL query request. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query:


```apex
ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId);
System.debug(statusOutput);
```

### `querySqlStatus(queryId, waitTimeMs)`

Get the status of an SQL query request and specify the time to wait before returning the response. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId, Integer waitTimeMs)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _waitTimeMs_

    - : Type: Integer

      Maximum time (in milliseconds) to wait for the result. Configure a wait time up to 10 seconds before returning the status without chunk information. If unspecified, the status is returned immediately. Use this to avoid resource limits by delaying requests.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query with wait time:


```apex
ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId, 55);
System.debug(statusOutput);
```

### `querySqlStatus(queryId, dataspace)`

Get the status of an SQL query request and specify the data space. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query with a data space:


```apex
ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId, 'default');
System.debug(statusOutput);
```

### `querySqlStatus(queryId, dataspace, waitTimeMs)`

Get the status of an SQL query request. Specify the data space and time to wait before returning the response. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId, String dataspace, Integer waitTimeMs)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

- _waitTimeMs_

    - : Type: Integer

      Maximum time (in milliseconds) to wait for the result. Configure a wait time up to 10 seconds before returning the status. If unspecified, the status is returned immediately. Use this to avoid resource limits by delaying requests.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query with a data space and wait time:


```apex
ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId, 'default', 100);
System.debug(statusOutput);
```

### `querySqlStatus(queryId, workloadName, dataspace)`

Get the status of an SQL query request. Specify the workload name and data space. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId, String workloadName, String dataspace)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query with a workload name and data space:


```apex
ConnectApi.QuerySqlInput input = new ConnectApi.QuerySqlInput();
input.sql = 'select * from "passenger2__dll"';
ConnectApi.QuerySqlOutput output = ConnectApi.CdpQuery.querySql(input);
System.debug(output);


ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId, 'workloadName', 'default');
System.debug(statusOutput);
```

### `querySqlStatus(queryId, workloadName, dataspace, waitTimeMs)`

Get the status of an SQL query request. Specify the workload name, data space, and time to wait before returning the response. Results are available for up to 24 hours.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.QuerySqlStatus querySqlStatus(String queryId, String workloadName, String dataspace, Integer waitTimeMs)`



#### Parameters

- _queryId_

    - : Type: String

      ID of the query to return the status for, for example `MTAuMjMuMTU2LjIwODo3NDg0_49169cf8-a6f4-738f-6544-c3a7ba2ff548`. The query ID is returned in the `querySql` response.

- _workloadName_

    - : Type: String

      Description of the scenario, task, or application name that your query handles. Set this value to help Salesforce Customer Support assist you with debugging issues.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

- _waitTimeMs_

    - : Type: Integer

      Maximum time (in milliseconds) to wait for the result. Configure a wait time up to 10 seconds before returning the status . If unspecified, the status is returned immediately. Use this to avoid resource limits by delaying requests.

#### Return Value

Type: [`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-query-sql-status.md)

#### Usage

Retrieve the _queryId_ from the initial query request. To submit an SQL query request for execution, call [`querySql(input)`](#querysqlinput), [`querySql(input, dataspace)`](#querysqlinput-dataspace), or [`querySql(input, workloadName, dataspace)`](#querysqlinput-workloadname-dataspace).

#### Example

Get the status of a query with a workload name, data space, and wait time:


```apex
ConnectApi.QuerySqlStatus statusOutput = ConnectApi.CdpQuery.querySqlStatus(output.status.queryId, 'workloadName', 'default', 100);
System.debug(statusOutput);
```

### `queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset)`

Query a Calculated Insight object.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryCalculatedInsights(String ciName, String dimensions, String measures, String orderby, String filters, Integer batchSize, Integer offset)`



#### Parameters

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

- _dimensions_

    - : Type: String

      Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

- _measures_

    - : Type: String

      Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope or specific type, such as `[GenderId__c=Male,​FirstName__c=Angel]`.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `4999`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity)`

Query a Calculated Insight object within a specified time range.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryCalculatedInsights(String ciName, String dimensions, String measures, String orderby, String filters, Integer batchSize, Integer offset, String timeGranularity)`



#### Parameters

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

- _dimensions_

    - : Type: String

      Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

- _measures_

    - : Type: String

      Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope or specific type, such as `[GenderId__c=Male,​FirstName__c=Angel]`.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `4999`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _timeGranularity_

    - : Type: String

      Time range for the measures. Values are:

      -   `HOUR`
      -   `DAY`
      -   `MONTH`
      -   `QUARTER`
      -   `YEAR`

      If unspecified, no time range is applied.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryCalculatedInsights(ciName, dimensions, measures, orderby, filters, batchSize, offset, timeGranularity, dataspace)`

Query a Calculated Insight object within a specified time range and specify the data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryCalculatedInsights(String ciName, String dimensions, String measures, String orderby, String filters, Integer batchSize, Integer offset, String timeGranularity, String dataspace)`



#### Parameters

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

- _dimensions_

    - : Type: String

      Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

- _measures_

    - : Type: String

      Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope or specific type, such as `[GenderId__c=Male,​FirstName__c=Angel]`.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `4999`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _timeGranularity_

    - : Type: String

      Time range for the measures. Values are:

      -   `HOUR`
      -   `DAY`
      -   `MONTH`
      -   `QUARTER`
      -   `YEAR`

      If unspecified, no time range is applied.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, filters, fields, batchSize, offset, orderby)`

Query a Profile data model object using filters.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String filters, String fields, Integer batchSize, Integer offset, String orderby)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

- _filters_

    - : Type: String

      Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`.

- _fields_

    - : Type: String

      Comma-separated list of up to 50 field names that you want to include in the result, for example, `Id__c,FirstName__c,​GenderId__c,Occupation__c`. If unspecified, `Id__c` is returned.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, id, searchKey, filters, fields, batchSize, offset, orderby)`

Query a Profile data model object using filters and a search key.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String id, String searchKey, String filters, String fields, Integer batchSize, Integer offset, String orderby)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

- _id_

    - : Type: String

      Value of the primary or secondary key field, for example, `John`. If unspecified, defaults to the value of the primary key field.

- _searchKey_

    - : Type: String

      If a field other than the primary key is used, name of the key field, for example, `FirstName__c`.

- _filters_

    - : Type: String

      Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`.

- _fields_

    - : Type: String

      Comma-separated list of up to 50 field names that you want to include in the result, for example, `Id__c,FirstName__c,​GenderId__c,Occupation__c`. If unspecified, `Id__c` is returned.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, id, childDataModelName, searchKey, filters, fields, batchSize, offset, orderby)`

Query a Profile data model object and a child object using filters and a search key.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String id, String childDataModelName, String searchKey, String filters, String fields, Integer batchSize, Integer offset, String orderby)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

- _id_

    - : Type: String

      Value of the primary or secondary key field, for example, `John`. If unspecified, defaults to the value of the primary key field.

- _childDataModelName_

    - : Type: String

      Name of the child data model object, for example, `UnifiedContactPointEmail__dlm`.

- _searchKey_

    - : Type: String

      If a field other than the primary key is used, name of the key field, for example, `FirstName__c`.

- _filters_

    - : Type: String

      Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`. Filters are applied to the parent object only.

- _fields_

    - : Type: String

      Comma-separated list of child object field names that you want to include in the result, for example, `Id__c,EmailAddress__c`. If unspecified, the first 10 alphabetically sorted fields are returned.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby)`

Query a Profile data model object and a Calculated Insight object using filters and a search key.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String id, String ciName, String searchKey, String dimensions, String measures, String filters, String fields, Integer batchSize, Integer offset, String orderby)`



#### Parameters

- _dataModelName_

    - : Type: String

      Name of the data model object, for example, `UnifiedIndividual__dlm`.

- _id_

    - : Type: String

      Value of the primary or secondary key field, for example, `John`. If unspecified, defaults to the value of the primary key field.

- _ciName_

    - : Type: String

      Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

- _searchKey_

    - : Type: String

      If a field other than the primary key is used, name of the key field, for example, `FirstName__c`.

- _dimensions_

    - : Type: String

      Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

- _measures_

    - : Type: String

      Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

- _filters_

    - : Type: String

      Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`.

- _fields_

    - : Type: String

      Comma-separated list of up to 50 field names that you want to include in the result, for example, `Id__c,FirstName__c,​GenderId__c,Occupation__c`. If unspecified, `Id__c` is returned.

- _batchSize_

    - : Type: Integer

      Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. If unspecified, no rows are skipped.

- _orderby_

    - : Type: String

      Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity)`

Query a Profile data model object and a Calculated Insight object using filters, a search key, and a time range.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String id, String ciName, String searchKey, String dimensions, String measures, String filters, String fields, Integer batchSize, Integer offset, String orderby, String timeGranularity)`



#### Parameters

**_dataModelName_**

Type: String

Name of the data model object, for example, `UnifiedIndividual__dlm`.

**_id_**

Type: String

Value of the primary or secondary key field, for example, `John`. If unspecified, defaults to the value of the primary key field.

**_ciName_**

Type: String

Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

**_searchKey_**

Type: String

If a field other than the primary key is used, name of the key field, for example, `FirstName__c`.

**_dimensions_**

Type: String

Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

**_measures_**

Type: String

Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

**_filters_**

Type: String

Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`.

**_fields_**

Type: String

Comma-separated list of up to 50 field names that you want to include in the result, for example, `Id__c,FirstName__c,​GenderId__c,Occupation__c`. If unspecified, `Id__c` is returned.

**_batchSize_**

Type: Integer

Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

**_offset_**

Type: Integer

Number of rows to skip before returning results. If unspecified, no rows are skipped.

**_orderby_**

Type: String

Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

**_timeGranularity_**

Type: String

Time range for the measures. Values are:

-   `HOUR`
-   `DAY`
-   `MONTH`
-   `QUARTER`
-   `YEAR`

If unspecified, no time range is applied.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `queryProfileApi(dataModelName, id, ciName, searchKey, dimensions, measures, filters, fields, batchSize, offset, orderby, timeGranularity, dataspace)`

Query a Profile data model object and a Calculated Insight object using filters, a search key, a time range, and a data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryOutput queryProfileApi(String dataModelName, String id, String ciName, String searchKey, String dimensions, String measures, String filters, String fields, Integer batchSize, Integer offset, String orderby, String timeGranularity, String dataspace)`



#### Parameters

**_dataModelName_**

Type: String

Name of the data model object, for example, `UnifiedIndividual__dlm`.

**_id_**

Type: String

Value of the primary or secondary key field, for example, `John`. If unspecified, defaults to the value of the primary key field.

**_ciName_**

Type: String

Name of the Calculated Insight object, for example, `IndividualChildrenCount__cio`.

**_searchKey_**

Type: String

If a field other than the primary key is used, name of the key field, for example, `FirstName__c`.

**_dimensions_**

Type: String

Comma-separated list of up to 10 dimensions, such as `GenderId__c`, to project. If unspecified, this parameter includes all of the available dimensions.

**_measures_**

Type: String

Comma-separated list of up to 5 measures, such as `TotalSales__c`, to project. If unspecified, this parameter includes all of the available measures.

**_filters_**

Type: String

Comma-separated list of equality expressions within square brackets, for example, `[FirstName__c=DON]`.

**_fields_**

Type: String

Comma-separated list of up to 50 field names that you want to include in the result, for example, `Id__c,FirstName__c,​GenderId__c,Occupation__c`. If unspecified, `Id__c` is returned.

**_batchSize_**

Type: Integer

Number of items to return. Values are from 1–4,999. If unspecified, the default value is `100`.

**_offset_**

Type: Integer

Number of rows to skip before returning results. If unspecified, no rows are skipped.

**_orderby_**

Type: String

Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

**_timeGranularity_**

Type: String

Time range for the measures. Values are:

-   `HOUR`
-   `DAY`
-   `MONTH`
-   `QUARTER`
-   `YEAR`

If unspecified, no time range is applied.

**_dataspace_**

Type: String

Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-output.md)

### `universalIdLookupBySourceId(entityName, dataSourceId, dataSourceObjectId, sourceRecordId)`

Look up objects by source ID.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryDataOutput universalIdLookupBySourceId(String entityName, String dataSourceId, String dataSourceObjectId, String sourceRecordId)`



#### Parameters

- _entityName_

    - : Type: String

      Entity name.

- _dataSourceId_

    - : Type: String

      Data source ID.

- _dataSourceObjectId_

    - : Type: String

      Data source object ID.

- _sourceRecordId_

    - : Type: String

      Source record ID.

#### Return Value

Type: [`ConnectApi.CdpQueryDataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-data-output.md)

### `universalIdLookupBySourceId(entityName, dataSourceId, dataSourceObjectId, sourceRecordId, dataspace)`

Look up objects by source ID and specify the data space.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpQueryDataOutput universalIdLookupBySourceId(String entityName, String dataSourceId, String dataSourceObjectId, String sourceRecordId, String dataspace)`



#### Parameters

- _entityName_

    - : Type: String

      Entity name.

- _dataSourceId_

    - : Type: String

      Data source ID.

- _dataSourceObjectId_

    - : Type: String

      Data source object ID.

- _sourceRecordId_

    - : Type: String

      Source record ID.

- _dataspace_

    - : Type: String

      Name of the data space to query. If unspecified, the `default` data space is used.

#### Return Value

Type: [`ConnectApi.CdpQueryDataOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-query-data-output.md)

