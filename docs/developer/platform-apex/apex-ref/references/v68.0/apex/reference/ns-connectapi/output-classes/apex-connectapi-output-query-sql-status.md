---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07796df801042f34b4a9b3bbcf79e087e5eed319665c2c2e5e5035851f661f35
title: ConnectApi.QuerySqlStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-query-sql-status.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79af76c2f060af6faa343fa099b5147edb1cb78a044c500e13485e43dbfb7fff
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlStatus

Represents the status of an SQL query.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`chunkCount`|Long|Number of chunks available for extraction.|62.0|
|`completionStatus`|[`QuerySqlStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiquerysqlstatusenum)|Completion status of the query.<ul><li>`Finished`</li><li>`ResultsProduced`</li><li>`Running`</li><li>`Unspecified`</li></ul>|62.0|
|`expirationTime`|String|Time when the query expires. You can't make requests to an expired query.|62.0|
|`progress`|Double|A number between 0 and 1 that indicates the current progress of query. <ul><li>`0`: The query execution has not started.</li><li>`1`: The query execution is complete and the results are available for you to retrieve.</li></ul>|62.0|
|`queryId`|String|ID of the query for which status information is returned.|62.0|
|`rowCount`|Long|Number of rows available for extraction.|62.0|

**See Also**  


-   [querySqlStatus(queryId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid)
-   [querySqlStatus(queryId, waitTimeMs)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid-waittimems)
-   [querySqlStatus(queryId, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid-dataspace)
-   [querySqlStatus(queryId, dataspace, waitTimeMs)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid-dataspace-waittimems)
-   [querySqlStatus(queryId, workloadName, dataspace)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid-workloadname-dataspace)
-   [querySqlStatus(queryId, workloadName, dataspace, waitTimeMs)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpquery-static-methods.md#querysqlstatusqueryid-workloadname-dataspace-waittimems)

