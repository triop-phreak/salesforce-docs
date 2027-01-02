---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11da54c52e49437386c647a930423ef964236ef4d4b21c9b4139f5a74504a054
title: AcademicTermEnrollmentCampus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academictermenrollmentcampus.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermenrollmentcampus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6266a4a967629d755c20b290e2a243fd0b97f90a906912c4296d16fb46ba8948
products:
  - Education
---

# AcademicTermEnrollmentCampus

Represents a campus that a learner attends during an academic term, including the primary campus and any additional campuses for that term. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermEnrollmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic term enrollment that's associated with the academic term enrollment campus.

  This field is a relationship field.

- **Relationship Name**: AcademicTermEnrollment
- **Relationship Type**: Lookup
- **Refers To**: AcademicTermEnrollment

### CampusId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The campus that's associated with the academic term enrollment campus.

  This field is a relationship field.

- **Relationship Name**: Campus
- **Relationship Type**: Lookup
- **Refers To**: Account

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the association between the campus and the academic term enrollment ends.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the academic term enrollment campus.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the association between the campus and the academic term enrollment starts.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the association between the campus and the academic term enrollment.
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicTermEnrollmentCampusChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AcademicTermEnrollmentCampusFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicTermEnrollmentCampusHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicTermEnrollmentCampusShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
