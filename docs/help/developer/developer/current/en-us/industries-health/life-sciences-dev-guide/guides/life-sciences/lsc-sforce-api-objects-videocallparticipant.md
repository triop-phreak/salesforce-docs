---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ad5e47723ad34443179bf970ea333bc76d0fcb7f9230663f8a6c48d2939a719
title: VideoCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-videocallparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-videocallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7005d213d82785ec6c51168f4d672b930f039a46517ce46acbba340cbc48d6d
products:
  - Life Sciences
---

# VideoCallParticipant

Standard and custom fields extend the standard `VideoCallParticipant` object to represent a participant of a video call. Participant information can come from the video call provider (for example, Zoom), or Salesforce. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Email

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The email address of the participant, from the video call provider.

### ExternalAttendeeIdentifier

- **Type**: string
- **Properties**: Filter, Nillable, Sort
- **Description**: The unique identifier used to identify the participant in a video call.

### ExternalUserIdentifier

- **Type**: string
- **Properties**: Filter, Nillable, Sort
- **Description**: The unique passcode assigned to the participant for joining the video call.

### IsAllowed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the participant is admitted into the video call (true) or not (false).
- **Default value**: `false`

### JoinDateTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the participant joins the video call.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is `null`, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LeaveDateTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the participant leaves the video call.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The name of the video call participant.

### RelatedAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Salesforce ID of the account record for this participant.

  This field is a relationship field.

- **Relationship Name**: RelatedAccount
- **Refers To**: Account

### RelatedPersonId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Salesforce ID of the user, lead, or contact record for this participant.

  This field is a polymorphic relationship field.

- **Relationship Name**: RelatedPerson
- **Refers To**: Contact, Lead, User

### VideoCallId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The identifier of the video call.

  This field is a relationship field.

- **Relationship Name**: VideoCall
- **Relationship Type**: Master-detail
- **Refers To**: VideoCall (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [VideoCallParticipantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

**See Also**

- [_Object Reference for the Salesforce Platform_: VideoCallParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallparticipant.htm)
