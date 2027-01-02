---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 715d862484cf4469bc433e04544df1cb2e37976ffadae119c65570b57bc048a7
title: AccountParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-accountparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-accountparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5718eeeb29d541b7d9db09288eb0631bce10a4d0bf4906e31a3c7a60744b17db
products:
  - Financial Services
---

# AccountParticipant

Represents information about a participant in the context of an account record. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the account related to the participant.

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Notes about this participant.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this participant is active.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An automatically generated name for the participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the user or group related to the participant.

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the object-based role for this participant.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [AccountParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AccountParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md) (API version 52.0)

  - : Feed tracking is available for the object.

- [AccountParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md) (API version 52.0)

  - : History is available for tracked fields of the object.
