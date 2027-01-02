---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 135300bf496ddd22ae051944097ee148ee7199b2c0eb333f1f16946a1be58961
title: ExpressionFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expressionfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expressionfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f88605d112e918dfe9948e14377254fb9ed86eb1198c6aacd61f264e9b8159b5
products:
  - Salesforce Platform
---

# ExpressionFilter

Represents a logical expression that’s used to control the execution of macro instructions. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExpressionFilter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expressionfilter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextId`|Macro Instruction ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterConditionLogic`|Filter Condition Logic|string| |255| | |
|`FilterDescription`|Filter Description|string| |255| | |
|`Id`|Expression Filter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Expression Filter Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

