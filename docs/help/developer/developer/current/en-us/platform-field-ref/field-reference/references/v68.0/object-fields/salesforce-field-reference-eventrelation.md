---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 348ae66f20bcf71123cf7baf9fffe1af70e10d66edd0fb22bd565e3594a17d1a
title: EventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca72955ea3656f2b70eeb7c961d8d446a86d0f675770e38b27fd08861738acf2
products:
  - Salesforce Platform
---

# EventRelation

Represents a person (a user, lead, or contact) or a resource (such as a conference room) invited to an event. This object lets you add or remove invitees from an event and use the API to manage invitees’ responses to invitations. If Shared Activities is enabled, EventRelation can also represent other objects that are related to an event. EventRelation does not support triggers, workflow, or data validation rules.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventrelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventId`|Event ID|reference| |18| | |
|`Id`|Event Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInvitee`|Is Invitee|boolean| | | | |
|`IsOrganizer`|Is Organizer|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelationId`|Relation ID|reference| |18| | |
|`RespondedDate`|Response Date|datetime| | | | |
|`Response`|Response|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

