---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cc6815b814429b0be958c0b8368dff64db869e9f53c2cf1a49665d199ed7d3f
title: CaseProceedingParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/collections/sforce-api-objects-caseproceedingparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-caseproceedingparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae63330f2ff7ec5114826ce7385604b7d87135d8ca336b7b3d2cfd498fdba1a9
products:
  - Industry Solutions
---

# CaseProceedingParticipant

Represents a junction between the case proceeding and a participant, such as an account or a contact. This object stores the details of a participant who is involved in a case proceeding. This object is available in API version 64.0 and later.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

When Compliant Data Sharing is enabled for the Case Proceeding object, a case proceeding participant represents information about a user or group of participants who have access to a case proceeding.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseProceedingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The case proceeding associated with the case proceeding participant record.

  This field is a relationship field.

- **Relationship Name**: CaseProceeding
- **Relationship Type**: Master-detail
- **Refers To**: CaseProceeding (the master object)

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments about why the participant has access to the case proceeding.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies whether the participant's association with the case proceeding is active (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the case proceeding participant record.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The participant associated with the case proceeding record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The participant role associated with the case proceeding participant record.

  This field is a relationship field.

- **Relationship Name**: ParticipantRole
- **Refers To**: ParticipantRole

### ParticipationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual type of presence of the participant during the case proceeding.
- **Possible values**:

  - `Absent`
  - `Present In Person`
  - `Virtual`

### Role

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The role of the participant associated with the case proceeding record.
- **Possible values**:

  - `Attorney`
  - `Defendant`
  - `Judge`
  - `Perpetrator`
  - `Plaintiff`
  - `Victim`
  - `Witness`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the participant in the case proceeding.
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [CaseProceedingParticipantFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CaseProceedingParticipantHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


