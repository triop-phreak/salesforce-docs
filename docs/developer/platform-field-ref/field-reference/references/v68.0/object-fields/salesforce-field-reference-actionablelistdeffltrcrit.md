---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 219b38327e2d6d6919c8663b6df5dd3db47cb41ab9a32cc83a47726f587ed824
title: ActionableListDefFltrCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistdeffltrcrit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistdeffltrcrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d591b4b2a595c4514b65aa91f35b6176e057059ffa490315920499d69678c4
products:
  - Salesforce Platform
---

# ActionableListDefFltrCrit

Represents a logical expression containing filter conditions to include or exclude data from the dataset that's associated with the actionable list definition. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListDefFltrCrit in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListDefinitionId`|Actionable List Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`FilterLogic`|Logical Expression|string| |255| | |
|`Id`|Actionable List Definition Filter Criteria Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SharingType`|Sharing Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ActionableListDefFltrCritShare

Sharing for ActionableListDefFltrCrit.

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

