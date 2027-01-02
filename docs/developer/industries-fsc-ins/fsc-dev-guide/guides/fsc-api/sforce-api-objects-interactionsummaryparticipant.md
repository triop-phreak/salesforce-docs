---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2659ad7bb02651d6e9c87e7d80f9657d833ea4a11103df14794a12ff8dbdeac4
title: InteractionSummaryParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-interactionsummaryparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-interactionsummaryparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4af6b4682592294e008d8a4329abf45db963e7e727d26fb8a4ae8099436de9fa
products:
  - Financial Services
---

# InteractionSummaryParticipant

Represents a user with whom an interaction summary is shared. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Notes about this participant.

### InteractionSummaryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The interaction summary that's shared with this user.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this participant is active.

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
- **Description**: The name of the interaction summary participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The user or group that the interaction summary is shared with.

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The role assigned to this participant.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteractionSummaryParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InteractionSummaryParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InteractionSummaryParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
