---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d78234becc6a3f5e17728fa7ee25c6eda2bbd6707823a1533a1626aed7ebdf
title: UserDefinedLabelAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userdefinedlabelassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userdefinedlabelassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 096afaae5fcaa73b1b753d5c456da3bf8461aa39a4e74507b4bd605b302b1dfc
products:
  - Salesforce Platform
---

# UserDefinedLabelAssignment

Represents a relationship between a record label and the item the user assigned it to. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserDefinedLabelAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdefinedlabelassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EntityType`|Object Type|string| |40| | |
|`Id`|Label Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemId`|Item ID|reference| |18| | |
|`LabelId`|Label ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SubjectOrName`|Item Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## UserDefinedLabelAssignmentShare

Sharing for UserDefinedLabelAssignment.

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

