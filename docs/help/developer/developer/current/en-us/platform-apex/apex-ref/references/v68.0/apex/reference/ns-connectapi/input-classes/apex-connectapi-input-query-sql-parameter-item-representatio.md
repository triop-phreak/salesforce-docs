---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f66f1e84bfa0ceef1109e3dbfde76e81591bff1647e1d700052c262b690d28a9
title: ConnectApi.QuerySqlParameterItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-query-sql-parameter-item-representatio.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-sql-parameter-item-representatio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 626fb98187a7e5f24fb43caed6d047afde225e18f20fd4cf16802296ec222515
products:
  - Salesforce Platform
---

# ConnectApi.QuerySqlParameterItem

Represents the parameter fields for an SQL query input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`name`|String|Name of the SQL parameter.|Required|62.0|
|`type`|[`TypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapitypeenum)|Type of the SQL parameter.<ul><li>`ArrayOfX`</li><li>`BigInt`</li><li>`Bool`</li><li>`Char`</li><li>`Date`</li><li>`Double`</li><li>`Foat`</li><li>`Integer`</li><li>`Numeric`</li><li>`Oid`</li><li>`SmallInt`</li><li>`Time`</li><li>`Timestamp`</li><li>`TimestampTZ`</li><li>`Unspecified`</li><li>`Varchar`</li></ul>|Required|62.0|
|`value`|String|Value of the SQL parameter.|Required|62.0|

