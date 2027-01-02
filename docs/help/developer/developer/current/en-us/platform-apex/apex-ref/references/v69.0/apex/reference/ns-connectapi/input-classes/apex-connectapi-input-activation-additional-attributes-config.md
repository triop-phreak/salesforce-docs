---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65ee641bafd6de6a13c20db5991d911ce7b55053ed167c6e23536b15ad38414d
title: ConnectApi.ActivationAdditionalAttributesConfigInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-activation-additional-attributes-config.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-additional-attributes-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37d1f6203f343ffe641266dd29b737e75cf6bdd261c74295925581705668bb7d
products:
  - Salesforce Platform
---

# ConnectApi.ActivationAdditionalAttributesConfigInput

Represents the additional attributes configuration for the market segment activation input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`activationPlatformAttrId`|String|Activation platform attribute ID.| |60.0|
|`dataSourceType`|String|Type of data source.| |60.0|
|`entityName`|String|Name of the entity.| |60.0|
|`filterExpression`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.AttributeFilterInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-attribute-filter.md)|Attribute filter expression.| |60.0|
|`isRolluppable`|Boolean|Indicates whether the attribute can roll up (`true`) or not (`false`).| |60.0|
|`label`|String|Label of the attribute.| |60.0|
|`name`|String|Name of the attribute.| |60.0|
|`preferredName`|String|Preferred name of the attribute.| |60.0|
|`queryPathConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.QueryPathInputConfig`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-path-config.md)|Query path from the `activateOn` entity to the additional attribute entity.| |60.0|
|`referenceAttributeName`|String|Developer name of the reference attribute.| |60.0|
|`source`|[`DataExportAttributeSourceEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataexportattributesource)|Activation attribute source.<ul><li>`Direct`</li><li>`Related`</li></ul>| |60.0|
|`type`|[`DataExportAttributeTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataexportattributetype)|Type of activation attribute.<ul><li>`Computed_Dimension`</li><li>`Computed_Measure`</li><li>`Model`</li><li>`Model_Related`</li><li>`Non_Aggregatable_Computed_Measure`</li></ul>| |60.0|

