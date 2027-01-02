---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71d27953e646444f1e242c6d9c27c0a1c54f45d77b7c0218970e29025f612c13
title: ActionableListMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 534fb8fc5e6bef2b0de4d5a27006cdf0ca77f0f2918e58e70e8f0353a88ab42c
products:
  - Salesforce Platform
---

# ActionableListMember

Represents an individual actionable list item. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListMember in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListId`|Actionable List ID|reference| |18| | |
|`ActionableListMemberStatusId`|Actionable List Member Status ID|reference| |18| | |
|`AdditionalIdentifier`|Additional Identifier|string| |40| | |
|`AssignmentStatus`|Assignment Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Actionable List Member ID|id| |18| | |
|`InsertOperationOnSync`|Insert Operation On Synchronization|string| |20| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecordStatus`|Record Status|picklist| |255| | |
|`ReferenceRecordId`|ReferenceRecord ID|reference| |18| | |
|`SourceRecordStatus`|Source Record Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ActionableListMemberHistory

History for tracked fields of ActionableListMember.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListMemberId`|Actionable List Member ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Actionable List Member History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ActionableListMemberShare

Sharing for ActionableListMember.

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

