---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcddc6295d19a8c122b1f0a341e006118b5c203e3d69ee07186d032f3945f2ff
title: GroupClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-groupclass.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-groupclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d110f3cb04defbf3e139084d98ee9cfc1f55de52c41e3cba4ae247af0340190
products:
  - Salesforce Platform
---

# GroupClass

Represents the classification of group members that receive similar benefits. Example classes include executives, union, and office workers. Child object of employer or group Account. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GroupClass in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`Code`|Code|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`Id`|Group Class ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentGroupClassId`|Group Class ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

## GroupClassHistory

History for tracked fields of GroupClass.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Group Class History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

