---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e63742f9c161c66d3352715fd3c17cd1e2c1371f2acff25dbc9a64d2f62c9c
title: SubjectAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-subjectassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-subjectassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb30041d4f84fec344faf04bd51fa32fad4580d9f521e1eaf3946e71d4792dbb
products:
  - Life Sciences
---

# SubjectAssignment

Represents a junction between a subject and the managed event that the subject is a part of. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the managed event that's associated with the subject assignment.

  This field is a polymorphic relationship field.

- **Relationship Name**: Assignment
- **Refers To**: MedicalInsight, MngEvent, MngEventParticipant, MngEventSessionParticipant

### AssignmentType

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**:

### IsHostSubject

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### ManagedEventReferenceId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: References the managed event ID based on the assignment type.

  This field is a relationship field.

- **Relationship Name**: ManagedEventReference
- **Refers To**: MngEvent

### MngEventSessionReferenceId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: References the managed event session ID based on the assignment type.

  This field is a relationship field.

- **Relationship Name**: MngEventSessionReference
- **Refers To**: MngEventSession

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the subject assignment.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### SubjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the subject associated with the subject assignment.

  This field is a relationship field.

- **Relationship Name**: Subject
- **Refers To**: Subject

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SubjectAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [SubjectAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [SubjectAssignmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
