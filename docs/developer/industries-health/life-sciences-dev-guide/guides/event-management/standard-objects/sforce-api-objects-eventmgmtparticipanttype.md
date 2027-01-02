---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe41a9d616cb999fd1e80972d3c9732894cd009c4661c8009e70866718557e36
title: EventMgmtParticipantType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-eventmgmtparticipanttype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventmgmtparticipanttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08021b82b8b49e5984d5ce9ead4fc5ae5e6e0094e0bc816d9ecdf926c49af72d
products:
  - Life Sciences
---

# EventMgmtParticipantType

Each row represents the category or classification of participants associated with a managed event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Event Management Participant Type.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StandardType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The standard participant types that are predefined.
- **Possible values**:

  - `Attendee`
  - `Colleague`
  - `Expert`
  - `NonProfiledAttendee`
  - `Other`
  - `WriteInAttendee`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The category of the event participant.

