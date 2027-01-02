---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15608dc02782f6f1aad224de47e44e700d9fc11ec236aeca4281ad05cb33b1f4
title: ConnectApi.QuerySqlMetadataItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-query-sql-metadata-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-metadata-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4971ea172b7a794563c606774ade9508d293167827000b8edc44b756b0cfc979
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlMetadataItem

Represents the metadata associated with an SQL query output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`innerElement`|[`ConnectApi.QuerySqlMetadataItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-sql-metadata-item.md)|Description of array fields.|62.0|
|`name`|String|Name of the field.|62.0|
|`nullable`|Boolean|Indicates if the field is nullable (`true`) or not (`false`).|62.0|
|`precision`|Integer|Precision for numeric fields.|62.0|
|`scale`|Integer|Scale for numeric fields.|62.0|
|`type`|[`TypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapitypeenum)|Type of the SQL parameter.<ul><li>`ArrayOfX`</li><li>`BigInt`</li><li>`Bool`</li><li>`Char`</li><li>`Date`</li><li>`Double`</li><li>`Foat`</li><li>`Integer`</li><li>`Numeric`</li><li>`Oid`</li><li>`SmallInt`</li><li>`Time`</li><li>`Timestamp`</li><li>`TimestampTZ`</li><li>`Unspecified`</li><li>`Varchar`</li></ul>|62.0|

