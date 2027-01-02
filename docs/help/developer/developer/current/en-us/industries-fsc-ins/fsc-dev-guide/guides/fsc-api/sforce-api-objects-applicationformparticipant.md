---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8081c8b28b7a73b5e55d0e7d7cb6e9168c0f2cb7bbca6a553e3c1a6e376597f8
title: ApplicationFormParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationformparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationformparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9acf2ce08b2837a264aa73635ef5d0eab6046e490686d8eb2ab24c518e1816b7
products:
  - Financial Services
---

# ApplicationFormParticipant

Represents information about the application form participant. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ApplicationFormId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The application form associated with the participant.

  This field is a relationship field.

- **Relationship Name**: ApplicationForm
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationForm (the master object)

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The additional information about the participant.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the application form participant is active (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the application form participant record.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The participant that's associated with the application form.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The default access level for a role that a participant can have in the context of a parent record.

  This field is a relationship field.

- **Relationship Name**: ParticipantRole
- **Relationship Type**: Lookup
- **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ApplicationFormParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ApplicationFormParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
