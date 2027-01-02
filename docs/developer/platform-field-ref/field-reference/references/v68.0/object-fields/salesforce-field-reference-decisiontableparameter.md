---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15cc939c6dc6fad8d4ff31f976ac02e638d9218e29c4993a4a3af45413b660d9
title: DecisionTableParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-decisiontableparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-decisiontableparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32d674c60d29379fc525e43f3ef4457222416f32a178380ef8c14b5d24f3c141
products:
  - Salesforce Platform
---

# DecisionTableParameter

Represents an input or output field in a decision table. An input field is a field in the business rule object or custom metadata type that contains values used by the decision table to evaluate field values. An output field is a field in the business rule object or custom metadata type that contains the values provided as outcomes for a rule.

For more information, see DecisionTableParameter in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DecisionTableId`|Decision Table ID|reference| |18| | |
|`FieldName`|Attribute|string| |120| | |
|`Id`|Decision Table Parameter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGroupByField`|Group By Field|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Operator`|Operator|picklist| |255| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Usage`|Type|picklist| |255| | |

