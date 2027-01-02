---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92ab082bb3370b99b8c1297a48ade47d9022bcbfd11a1928cd95b95ac6fc7cc3
title: ConnectApi.QuerySqlPageOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-query-sql-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3fab440262cab03023d8d6e0b5d895a666927dfbcd5a47056d470a757a51c4f
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlPageOutput

Represents the rows output for an SQL query.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataRows`|[`ConnectApi.QuerySqlRowRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-row.md)|Data associated with the SQL.|62.0|
|`metadata`|[`ConnectApi.QuerySqlMetadataItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-metadata-item.md)|Metadata associated with the SQL.|62.0|
|`returnedRows`|Long|Number of rows returned by the query.|62.0|

**See Also**  


-   [querySqlRows(queryId, offset, rowLimit)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit)
-   [querySqlRows(queryId, offset, rowLimit, omitSchema)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit-omitschema)
-   [querySqlRows(queryId, offset, rowLimit, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit-dataspace)
-   [querySqlRows(queryId, offset, rowLimit, omitSchema, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit-omitschema-dataspace)
-   [querySqlRows(queryId, offset, rowLimit, workloadName, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit-workloadname-dataspace)
-   [querySqlRows(queryId, offset, rowLimit, omitSchema, workloadName, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlrowsqueryid-offset-rowlimit-omitschema-workloadname-dataspace)

