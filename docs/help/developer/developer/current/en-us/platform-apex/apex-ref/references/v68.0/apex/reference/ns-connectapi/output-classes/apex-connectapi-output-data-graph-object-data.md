---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f697ac04cee6c54011480eafefc144ba7a4eba77b7a79eb15064c4f064dc9dd
title: ConnectApi.DataGraphObjectData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-data-graph-object-data.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-object-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ebeef18c8d79c7a6fdb1faadc91375496b869ae62255b50324586f5fef425e4
products:
  - Salesforce Platform
---

# ConnectApi.DataGraphObjectData

Represents object metadata for a data graph.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataGraphSourceDevName`|String|Developer name of the source data graph for the data object.|61.0|
|`developerName`|String|Developer name of the data object for the data graph.|59.0|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.DataGraphField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-field.md#connectapidatagraphfield)>|List of fields for the data object of the data graph.|59.0|
|`filterCriteria`|String|Filter criteria for the data object of the data graph.|59.0|
|`memberDmoName`|String|Name of the member Data Model Object (DMO) for the data graph.|59.0|
|`paths`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.DataGraphRelationship`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-relationship.md#connectapidatagraphrelationship)>|List of data path relationships for the object data of the data graph.|59.0|
|`recencyCriteria`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.RecencyCriteria`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recency-criteria.md#connectapirecencycriteria)>|List of recency criteria for the object data of the data graph.|59.0|
|`relatedObjects`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.DataGraphObjectData`](#connectapidatagraphobjectdata)>|Recursive list of related data objects for the data graph.|59.0|
|`type`|[`DataGraphObjectTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidatagraphobjecttypeenum)|Data type of the data object for the data graph. <ul><li>`Adg`</li><li>`AdgActivationAudience`</li><li>`AdgExternal`</li><li>`Bridge`</li><li>`Calculated`</li><li>`CalculatedRealTime`</li><li>`CalculatedStreaming`</li><li>`Curated`</li><li>`Custom`</li><li>`Derived`</li><li>`MlPrediction`</li><li>`ObjectTypeUnspecified`</li><li>`Package`</li><li>`SegmentMembership`</li><li>`Standard`</li><li>`System`</li><li>`Transform`</li></ul>|59.0|

