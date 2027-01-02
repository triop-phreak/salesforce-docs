---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f238a5b076ac8fbd6b3de1b62979b2cb23f01dc8d7e0bb792b1165fff99f10f2
title: ConnectApi.ActivationAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-attribute.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af9d0fd228234ee746773992b9e303a9aaf7cabd08109e539982bb4de49e6b17
products:
  - Salesforce Platform
---

# ConnectApi.ActivationAttribute

Represents the activation attribute output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activationPlatformAttrId`|String|ID of the activation platform attribute.|60.0|
|`attributeLabel`|String|Label of the activation attribute.|60.0|
|`attributeName`|String|Name of the activation attribute.|60.0|
|`curatedFieldId`|String|Curated ID field for the activation attribute.|60.0|
|`dataSourceType`|String|Data source type for the activation attribute.|60.0|
|`entityName`|String|Entity name of the activation attribute.|60.0|
|`filterExpression`|[`ConnectApi.AttributeFilterExpression`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-attribute-filter-expression.md)|Filter expression for the activation attribute.|60.0|
|`path`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryPathConfigList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-path-config-list.md)>|Query path for the activation attributes.|60.0|
|`preferredName`|String|Preferred name of the activation attribute.|60.0|
|`refAttrDeveloperName`|String|Developer name of the referrence attribute.|60.0|
|`source`|[`DataExportAttributeSourceEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataexportattributesource)|Activation attribute source.<ul><li>`Direct`</li><li>`Related`</li></ul>|60.0|
|`type`|[`DataExportAttributeTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataexportattributetype)|Type of activation attribute.<ul><li>`Computed_Dimension`</li><li>`Computed_Measure`</li><li>`Model`</li><li>`Model_Related`</li><li>`Non_Aggregatable_Computed_Measure`</li></ul>|60.0|

