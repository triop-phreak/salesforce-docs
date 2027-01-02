---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aca069798fc6874564d16d5e2cc2209edb226400241270dfbf112bc32ef79670
title: EventMgmtPtcpTypeRoleMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-eventmgmtptcptyperolemap.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventmgmtptcptyperolemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a32c8ca060c4e042629e0a66c363ca3d5c3f1348b6f63c48f9aea4abfd94ffd8
products:
  - Life Sciences
---

# EventMgmtPtcpTypeRoleMap

Each row represents the mapping of allowed participant roles to specific participant types for a given event type. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EventMgmtParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the participant role that defines the responsibility or function of the participant within the event.

  This field is a relationship field.

- **Relationship Name**: EventMgmtParticipantRole
- **Refers To**: EventMgmtParticipantRole

### EventMgmtParticipantTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the category of an event participant.

  This field is a relationship field.

- **Relationship Name**: EventMgmtParticipantType
- **Refers To**: EventMgmtParticipantType

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the participant type and role mapping is currently active (True) or not (False).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### MngEventTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the managed event type for which the participant type and role combination is allowed.

  This field is a relationship field.

- **Relationship Name**: MngEventType
- **Refers To**: MngEventType

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Event Management Participant Type Role Mapping.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

