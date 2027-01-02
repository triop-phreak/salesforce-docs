---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30165191bfd64affc584c3eb9f00f2685f1a15fe9ba48c269a0fe26d36646bb9
title: ConnectApi.QuerySqlInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-query-sql.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-sql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1562df4e6e0a955c54007bf6c2752ddee1b8db5a23d4cac497ac2d5f52483da8
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlInput

Represents the input to create an SQL query.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`adaptiveTimeout`|Integer|Amount of time (in seconds) for the query engine to respond to the request. `0` will return the queryId, status, and metadata, but no data associated with the SQL. The maximum value is `15`.|Optional|63.0|
|`querySettings`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Settings to adjust the query execution behavior: <ul><li>`date_style`—Order of Year, Month, and Day for parsing date strings, for example `MDY` and `DMY`.</li><li>`lc_time`—Locale for date literals using ISO language and country code, for example `en_US` and `de_AT`.</li><li>`query_timeout`—Execution limit in milliseconds before the query is terminated, for example `1800000ms`.</li></ul>|Optional|62.0|
|`rowLimit`|Long|Maximum number of rows to include in the response. Fewer rows may be returned.|Optional|62.0|
|`sql`|String|SQL expression.|Required|62.0|
|`sqlParameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.QuerySqlParameterItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-sql-parameter-item-representatio.md)>|Value and type information about the SQL parameters.|Optional|62.0|

**See Also**  


-   [querySql(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput)
-   [querySql(input, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput-dataspace)
-   [querySql(input, workloadName, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput-workloadname-dataspace)

