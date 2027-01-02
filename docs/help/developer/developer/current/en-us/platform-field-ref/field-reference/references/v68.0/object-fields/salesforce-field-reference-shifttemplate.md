---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5bcac1bd8e3cb520e91b50ed7b938cc11ce9c63e1221466a78793d95522f008
title: ShiftTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shifttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shifttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5541e0d2c551ee15a263831cd1eb1f03566f78afa67bc363d56e6fe7a3a9d71
products:
  - Salesforce Platform
---

# ShiftTemplate

Represents a template for creating shifts. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ShiftTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shifttemplate.htm) in the *Consumer Goods Cloud Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BackgroundColor`|Background Color|string| |7| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Duration`|Work Duration (Hours)|double| | |6|2|
|`Id`|Shift Template ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNonStandard`|Non-Standard|boolean| | | | |
|`JobProfileId`|Job Profile ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Shift Template Name|string| |50| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecordsetFilterCriteriaId`|Recordset Filter Criteria ID|reference| |18| | |
|`ShiftTemplateDurationType`|Duration Type|picklist| |255| | |
|`StartTime`|Start Time|time| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeSlotType`|Time Slot Type|picklist| |255| | |

## ShiftTemplateShare

Sharing for ShiftTemplate.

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

