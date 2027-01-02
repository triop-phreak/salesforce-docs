---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65777b6714d01bf36ede26dd58924d9d8d349783840af546a4c17ae5fa2dc1b7
title: EventMgmtParticipantRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-eventmgmtparticipantrole.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventmgmtparticipantrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d673ef552a1214a90b91c5a9ab9cc3b0afbf108a0a11f6a76affee01e9c20977
products:
  - Life Sciences
---

# EventMgmtParticipantRole

Each row represents the responsibility or function a participant performs within an event. For example, organizing, coordinating, presenting, or attending. This object is available in API version 67.0 and later.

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
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Event Management Participant Role.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Role

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Represents the configurable name of the role assigned to a participant in a managed event.

### StandardRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Represents the predefined participant role provided by the system.
- **Possible values**:

  - `Approver`
  - `Attendee`
  - `Contributor`
  - `Coordinator`
  - `Coorganizer`
  - `Expert`
  - `HostOrganizer`
  - `HostSpeaker`
  - `Organizer`
  - `Other`
  - `SatelliteOrganizer`

