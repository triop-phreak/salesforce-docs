---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19dcf5e394c00955d376961bf7dde781ff052fac40bdee88f4a4650fb5b010a6
title: PositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objects-positionqualification.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objects-positionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff7e1820547c465fbea7e6cf29c11369b9c2378a6d811c8e56c39acd11f37565
products:
  - Nonprofit
---

# PositionQualification

Represents a position-based qualification. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the qualification.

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
- **Description**: The name of the position.

### PositionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The position related to the position qualification.

  This field is a relationship field.

- **Relationship Name**: Position
- **Relationship Type**: Master-detail
- **Refers To**: Position (the master object)

### ProficiencyLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The proficiency level that's required for this qualifiation.
- **Possible values**:

  - `Advanced`
  - `Beginner`
  - `Intermediate`

### QualificationLevel

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number that represents the level requirement for the qualification.

### QualificationReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A lookup to the record that confirms the qualification. Options include Competency, Certification, Examination, Education, and Disability records.

  This field is a polymorphic relationship field.

- **Relationship Name**: QualificationReferenceRecord
- **Refers To**: Competency and Examination

## Usage

If a job position requires the person who fills it hold a qualification, the qualification requirement is referenced here. For example, to work as a child care volunteer, the person performing the work is required to hold a current CPR certification. The CPR certification requirement would be referenced in this object.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PositionQualificationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PositionQualificationFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PositionQualificationHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PositionQualificationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PositionQualificationShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
