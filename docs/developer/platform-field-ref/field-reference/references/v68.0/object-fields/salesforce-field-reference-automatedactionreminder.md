---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03ac4a98fe8e4aee6a294c564df58bfea446d7dcf5a01f9b6e40b5be849917a5
title: AutomatedActionReminder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-automatedactionreminder.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-automatedactionreminder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 111ec0c130d1bffce32315f56ff0d0f0fe9759ffdf1e690dfa85538c9c9eb922
products:
  - Salesforce Platform
---

# AutomatedActionReminder

Represents a reminder to the end user to take an action in the future. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AutomatedActionReminder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_automatedactionreminder.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionTakenDateTime`|Action Taken Date Time|datetime| | | | |
|`AutomatedActionId`|Automated Action ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Automated Action Reminder ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsValidForUser`|Is Valid For User|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## AutomatedActionReminderShare

Sharing for AutomatedActionReminder.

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

