---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bbddd614622146b6d0d215b8c7c43dc88d6d611695381a31681a467f422a0bb
title: AcademicLeave
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicleave.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicleave.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e70cc0e9dbfc507c9e4a30a41c42c62e204f87ec9406dd975c84d242ee03614
products:
  - Education
---

# AcademicLeave

Represents a leave from an academic enrollment. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicEnrollmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic enrollment that the leave applies to.

  This field is a relationship field.

- **Relationship Name**: AcademicEnrollment
- **Relationship Type**: Lookup
- **Refers To**: AcademicEnrollment

### ApprovalStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the approval status of the leave.
- **Possible values**:

  - `Approved`
  - `Not Approved`

### ClosingCaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case that closes the leave.

  This field is a relationship field.

- **Relationship Name**: ClosingCase
- **Relationship Type**: Lookup
- **Refers To**: Case

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the leave.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the leave ends.

### EstablishingCaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case that establishes the leave.

  This field is a relationship field.

- **Relationship Name**: EstablishingCase
- **Relationship Type**: Lookup
- **Refers To**: Case

### ExpirationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the leave expires.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LearnerContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact who is the learner for the leave.

  This field is a relationship field.

- **Relationship Name**: LearnerContact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### LeaveType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the leave.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the academic leave.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date when the leave starts.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the leave.
- **Possible values**:

  - `Active`
  - `Inactive`
  - `Completed`
  - `Expired`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicLeaveFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicLeaveHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicLeaveShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
