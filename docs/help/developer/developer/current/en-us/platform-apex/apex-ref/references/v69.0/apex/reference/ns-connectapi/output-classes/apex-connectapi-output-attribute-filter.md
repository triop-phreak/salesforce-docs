---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb8d455d036cca3b7b1fe8ad711c2fb455ae150c4216fd3b1a79bf90d697a4ba
title: ConnectApi.AttributeFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-attribute-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-attribute-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa9ae60630daf6ce34c8345dfa9bb02f9527184ebd608eb052dd3193affc33d2
products:
  - Salesforce Platform
---

# ConnectApi.AttributeFilter

Represents the attribute filter output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeId`|String|ID of the attribute.|60.0|
|`attributeName`|String|Name of the attribute.|60.0|
|`dateUnits`|Datetime|Date units for the attribute.|60.0|
|`operator`|String|Operator for the attribute.|60.0|
|`type`|[`FilterOperatorDataTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilteroperatordatatype)|Type of attribute.<ul><li>`FilterOperatorDataTypeBoolean`</li><li>`FilterOperatorDataTypeDate`</li><li>`FilterOperatorDataTypeDateOnly`</li><li>`FilterOperatorDataTypeExactlyRelativeDate`</li><li>`FilterOperatorDataTypeNumber`</li><li>`FilterOperatorDataTypeRelateToNowDate`</li><li>`FilterOperatorDataTypeText`</li></ul>|60.0|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Values for the attribute.|60.0|

