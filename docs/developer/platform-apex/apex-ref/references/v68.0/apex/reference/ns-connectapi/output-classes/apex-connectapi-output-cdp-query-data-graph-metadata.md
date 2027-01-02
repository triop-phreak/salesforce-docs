---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7645b8edd3ce8756731b4604cde6fc92c121077e00c94177c31045a1def7e98
title: ConnectApi.CdpQueryDataGraphMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-query-data-graph-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-data-graph-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0d36ff0659ef3f96d4d41216a0984dd16ff6acd55b4b23a93a10272b002993b
products:
  - Salesforce Platform
---

# ConnectApi.CdpQueryDataGraphMetadata

Represents metadata for a data graph.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataspaceName`|String|Name of the data space in which the data graph metadata resides.|59.0|
|`description`|String|Description of the data graph metadata.|59.0|
|`developerName`|String|Developer name of the data graph metadata.|59.0|
|`dgObject`|[`ConnectApi.DataGraphObjectData`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-object-data.md)|Metadata for the data object of the data graph.|59.0|
|`extendedProperties`|`Object`|Extended properties of the data graph metadata.|59.0|
|`idDmoName`|String|API name of the Data Model Object (DMO) that contains the ID table for the data graph.|59.0|
|`idsDmo`|[`ConnectApi.DataGraphIdsDmo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-ids-dmo.md)|Data about the DMO that contains the ID table for the data graph.|61.0|
|`primaryObjectName`|String|Name of the primary object for the data graph.|59.0|
|`primaryObjectType`|[`DataGraphObjectTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidatagraphobjecttypeenum)|Data type of the primary object for the data graph. <ul><li>`Adg`</li><li>`AdgActivationAudience`</li><li>`AdgExternal`</li><li>`Bridge`</li><li>`Calculated`</li><li>`CalculatedRealTime`</li><li>`CalculatedStreaming`</li><li>`Curated`</li><li>`Custom`</li><li>`Derived`</li><li>`MlPrediction`</li><li>`ObjectTypeUnspecified`</li><li>`Package`</li><li>`SegmentMembership`</li><li>`Standard`</li><li>`System`</li><li>`Transform`</li></ul>|59.0|
|`status`|[`DataGraphStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidatagraphstatusenum)|Status of the data graph.<ul><li>`Error`</li><li>`Inprogress`</li><li>`Published`</li><li>`Ready`</li><li>`StatusUnspecified`</li><li>`Unrecognized`</li></ul>|59.0|
|`valuesDmo`|[`ConnectApi.DataGraphValuesDmo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-values-dmo.md)|Data about the Data Model Object (DMO) that contains the JSON records for the data graph.|61.0|
|`valuesDmoName`|String|API name of the DMO that contains the JSON records for the data graph.|59.0|
|`version`|String|Version of the data graph metadata.|59.0|

