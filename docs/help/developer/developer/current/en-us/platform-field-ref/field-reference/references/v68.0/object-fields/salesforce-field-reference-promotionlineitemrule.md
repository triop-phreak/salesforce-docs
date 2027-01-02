---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 622362d0e18e44bbf0bff3c89b08b182029212e2f3202e09cf818f0d5fcdca31
title: PromotionLineItemRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionlineitemrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionlineitemrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41fc3f56b76a1e93e55ee427962276dc6c285541c02f098235cb815db6db845a
products:
  - Salesforce Platform
---

# PromotionLineItemRule

Lists compound conditions about a promotion. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PromotionLineItemRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionlineitemrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AreSubcategoriesIncluded`|Include subcategories|boolean| | | | |
|`AssociatedReferenceId`|Associated Reference ID|reference| |18| | |
|`AssociatedType`|Associated Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Promotion Line Item Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Promotion Line Item Rule Name|string| |255| | |
|`OperatorType`|Operator Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`TypeReferenceId`|Type Reference ID|reference| |18| | |
|`TypeValue`|Type Value|string| |255| | |

## PromotionLineItemRuleShare

Sharing for PromotionLineItemRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

