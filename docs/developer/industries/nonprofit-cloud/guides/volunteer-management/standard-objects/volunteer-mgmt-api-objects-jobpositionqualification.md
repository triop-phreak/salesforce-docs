---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5379d826e4192e9203d30f6d15a83d6dbc13822275f25046d229421fb0dc4762
title: JobPositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objects-jobpositionqualification.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objects-jobpositionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d07fb2f8835099c36b81ce26e4b762af6447209573c1d87d14dcd183317c16a
products:
  - Nonprofit
---

# JobPositionQualification

Represents a job position qualification. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the qualification.

### JobPositionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The job position that's related to the job position qualification.

  This field is a relationship field.

- **Relationship Name**: JobPosition
- **Relationship Type**: Master-detail
- **Refers To**: JobPosition (the master object)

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
- **Description**: The name of the job position qualification.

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as JobPositionQualification.

- [JobPositionQualificationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [JobPositionQualificationFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [JobPositionQualificationHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [JobPositionQualificationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [JobPositionQualificationShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
