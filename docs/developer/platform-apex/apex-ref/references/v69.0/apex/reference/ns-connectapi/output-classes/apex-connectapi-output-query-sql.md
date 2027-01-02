---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80154e35239709e5ee5350051f98e040c80924d231aeb0a59d76f7d2ac5ac2a2
title: ConnectApi.QuerySqlOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-query-sql.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426afcc6bfd4de66c5d977a88f544817d8ee65a5f45d610ddf500b177eb39476
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlOutput

Represents the SQL query output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataRows`|[`ConnectApi.QuerySqlRowRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-row.md)|Data associated with the SQL.|62.0|
|`metadata`|[`ConnectApi.QuerySqlMetadataItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-metadata-item.md)|Metadata associated with the SQL.|62.0|
|`returnedRows`|Long|Number of rows returned by the query.|62.0|
|`status`|[`ConnectApi.QuerySqlStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-status.md)|Metadata related to the status of an SQL query.|62.0|

**See Also**  


-   [querySql(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput)
-   [querySql(input, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput-dataspace)
-   [querySql(input, workloadName, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlinput-workloadname-dataspace)

