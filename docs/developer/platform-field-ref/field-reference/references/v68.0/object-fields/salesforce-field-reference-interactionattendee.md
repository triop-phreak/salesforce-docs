---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32421e4d6609b867735c232957466a6d0a0435685f7fe3365c4cb627f7551f58
title: InteractionAttendee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-interactionattendee.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-interactionattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79bde4ac6e73063de702436eeec73b44fbb8ef8e33de249de2cb841b928964da
products:
  - Salesforce Platform
---

# InteractionAttendee

Represents an attendee of an interaction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InteractionAttendee in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttendeeResponse`|Attendee Response|picklist| |40| | |
|`AttendeeType`|Attendee Type|picklist| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailAddress`|Email Address|email| |80| | |
|`EventId`|Activity ID|reference| |18| | |
|`Id`|Interaction Attendee ID|id| |18| | |
|`InteractionId`|Interaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOrganizer`|Organizer|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncedDateTime`|Last Synced Date Time|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

## InteractionAttendeeHistory

History for tracked fields of InteractionAttendee.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Interaction Attendee History ID|id| |18| | |
|`InteractionAttendeeId`|Interaction Attendee ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

