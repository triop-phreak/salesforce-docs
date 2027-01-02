---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04f2e72cba1ecbf3aaef03242bfd174c3d3c58a8afe29134da7c4ff77885eafb
title: JobPositionAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-object-jobpositionassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-object-jobpositionassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d703449ae41a4f2538f31597490ee1e4f64c8a63172d7594719f1b9deb3f09d
products:
  - Nonprofit
---

# JobPositionAssignment

Represents the assignment of a person to a specific JobPositionShift on a specific day. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### ActualDuration

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The time difference in hours between the actual start time and actual end time.

### ActualEndTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time the position assignment actually ended.

### ActualStartTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time the position assignment actually started.

### AssignedAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the account record for the position assignment.

  This field is a relationship field.

- **Relationship Name**: AssignedAccount
- **Refers To**: Account

### AssignedContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the contact record for the position assignment.

  This field is a relationship field.

- **Relationship Name**: AssignedContact
- **Refers To**: Contact

### AssignedPositionShiftId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the job position shift record for the position assignment.

  This field is a relationship field.

- **Relationship Name**: AssignedPositionShift
- **Refers To**: JobPositionShift

### DoesCountTowardShiftCapacity

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether the job position assignment is part of the total capacity of the job position shift.

  This field is available from API version 65.0 and later.

- **Default value**: `false`

### JobPositionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the related job position.

  This field is a relationship field.

- **Relationship Name**: JobPosition
- **Refers To**: JobPosition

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
- **Description**: The name of the job position assignment.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object. ID of the creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### RelatedVolunteerInitiativeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the primary volunteer initiative for the position assignment.

  This field is a relationship field.

- **Relationship Name**: RelatedVolunteerInitiative
- **Refers To**: VolunteerInitiative

### ScheduledEndTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time the position assignment is scheduled to end.

### ScheduledStartTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time the position assignment is scheduled to start.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The status of the position assignment.
- **Possible values**:

  - `Absent`
  - `Awaiting Approval`
  - `Canceled`
  - `Complete`
  - `In Progress`
  - `Pending Verification`
  - `Upcoming`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as JopPositionAssignment.

- [JobPositionAssignmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [JobPositionAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [JobPositionAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [JobPositionAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [JobPositionAssignmentShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
