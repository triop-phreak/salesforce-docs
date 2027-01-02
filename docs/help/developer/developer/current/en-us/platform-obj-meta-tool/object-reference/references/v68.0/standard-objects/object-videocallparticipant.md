---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a6c9af2c0152b8bdf4c7f34a7ffacfe9729df553d40d012ebf9929be591b469
title: VideoCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8bd5a82ece607d100b4e829629468f22fe7909e3dbf6d256d195c1fde72733e
products:
  - Salesforce Platform
---
# VideoCallParticipant

Represents a participant in a video call. Participant information can come from the video call provider (for example, Zoom), or Salesforce.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Email

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The email address of the participant, from the video call provider.

### ExternalAttendeeIdentifier

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0

### ExternalUserIdentifier

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The participant's name or phone number. This information is provided by the video call provider.

### ParticipantType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The role of the participant in the video call. Available only in orgs that have Einstein Conversation Insights (ECI) enabled and ECI data stored on the Salesforce Platform.
- **Possible values:**
  - **Attendee** — Attendee
  - **Organizer** — Organizer

### RelatedPersonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The Salesforce ID of the user, lead, or contact record for this participant.

This is a polymorphic relationship field.
- **Relationship name:** RelatedPerson
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### VideoCallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 51.0
- **Description:** The ID of the video call record.

This is a relationship field.
- **Relationship name:** VideoCall
- **Relationship type:** masterdetail
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VideoCallParticipantChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

