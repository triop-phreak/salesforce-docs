---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c88a45b9836ab6b21495c3c3a191be531d5a04772925aa7d30eb97b7e3cf3ff2
title: InteractionParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-interactionparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-interactionparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e8d42d9a1f03b943451615d8d691290a74bdaa53a009ee90d4624fad37c6c22
products:
  - Financial Services
---

# InteractionParticipant

Represents a user or User Group with whom the interaction is shared. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Notes about this participant.

### InteractionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The call report that's shared with this user.

  This is a relationship field.

- **Relationship Name**: Interaction
- **Relationship Type**: Lookup
- **Refers To**: Interaction

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this participant is active.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the call report participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The user or group that the call report is shared with.

  This is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The role assigned to this participant.

  This is a relationship field.

- **Relationship Name**: ParticipantRole
- **Relationship Type**: Lookup
- **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteractionParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InteractionParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InteractionParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
