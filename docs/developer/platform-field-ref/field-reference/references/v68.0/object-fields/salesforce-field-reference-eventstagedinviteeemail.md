---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 646a514cab1642490cf193cee06cbdce3928148972f86eeab528a6a4a59fe54b
title: EventStagedInviteeEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventstagedinviteeemail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventstagedinviteeemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d9877b8596046ec0b12dac91c3d07338ed48c331dab8b94daf6d4a121765d4a
products:
  - Salesforce Platform
---

# EventStagedInviteeEmail

Represents the relationship between an event and an email address invited to the event that doesn’t match to a user, contact, or lead record. Data about the unmatched email address is represented in StagedInviteeEmail. This object represents event-related details, such as the invitee's attendance response to the event. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventStagedInviteeEmail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventstagedinviteeemail.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventId`|Event ID|reference| |18| | |
|`Id`|Event Staged Invitee Email ID|id| |18| | |
|`IsArchived`|Is Archived|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOrganizer`|Is Organizer|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Event Staged Invitee Email Name|string| |255| | |
|`StagedInviteeEmailId`|Staged Invitee Email ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

