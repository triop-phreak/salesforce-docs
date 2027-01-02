---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90d12ad06fa784b0288aadb6dcdcb703fc365d4a23f44dc5a37dc2fbc02ee1eb
title: ConnectApi.AttributeFilterInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-attribute-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-attribute-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 935462d5a7d5a1a7e7c8b560b3c075f1738f18a3ea513974ecb3c9745e0cd32a
products:
  - Salesforce Platform
---

# ConnectApi.AttributeFilterInput

Represents the attribute filter input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeId`|String|ID of the attribute.| |60.0|
|`attributeName`|String|Name of the attribute.| |60.0|
|`dateUnits`|Datetime|Date unit filter.| |60.0|
|`operator`|String|Operator of the attribute.| |60.0|
|`type`|[`FilterOperatorDataTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilteroperatordatatype)|Type of attribute.<ul><li>`FilterOperatorDataTypeBoolean`</li><li>`FilterOperatorDataTypeDate`</li><li>`FilterOperatorDataTypeDateOnly`</li><li>`FilterOperatorDataTypeExactlyRelativeDate`</li><li>`FilterOperatorDataTypeNumber`</li><li>`FilterOperatorDataTypeRelateToNowDate`</li><li>`FilterOperatorDataTypeText`</li></ul>| |60.0|
|`value`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|Filter values.| |60.0|

