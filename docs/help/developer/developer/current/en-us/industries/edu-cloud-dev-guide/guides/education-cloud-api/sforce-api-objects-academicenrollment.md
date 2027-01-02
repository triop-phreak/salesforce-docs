---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e83badf7809d84e71db3a83a5ed566d1f7dbd22f9475d1bb65aa317da13dc54
title: AcademicEnrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicenrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e49ddda266aa22873bf406d3fa185e1340bab4a1ed944a2357ffa5ef0084ca5
products:
  - Education
---

# AcademicEnrollment

Represents a learner's enrollment at an academic level. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicLevelId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic level that's associated with the academic enrollment.

  This field is a relationship field.

- **Relationship Name**: AcademicLevel
- **Relationship Type**: Lookup
- **Refers To**: AcademicLevel

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the academic enrollment ends.

### EndTermId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The academic term in which the academic enrollment ends.

  This field is a relationship field.

- **Relationship Name**: EndTerm
- **Relationship Type**: Lookup
- **Refers To**: AcademicTerm

### EnrollmentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the enrollment type for the academic enrollment, such as full-time or part-time.

### InstitutionalUnitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The institutional unit, such as a college or school, that the academic enrollment applies to.

  This field is a relationship field.

- **Relationship Name**: InstitutionalUnit
- **Relationship Type**: Lookup
- **Refers To**: Account

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LearnerAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account that represents the learner's business context.

  This field is a relationship field.

- **Relationship Name**: LearnerAccount
- **Relationship Type**: Lookup
- **Refers To**: Account

### LearnerContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The contact who is the learner for the academic enrollment.

  This field is a relationship field.

- **Relationship Name**: LearnerContact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### Level

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the level of education, such as undergraduate or graduate. Read-only field that's derived from the related academic level record.
- **Possible values**:

  - `Pre-K/Preschool`
  - `Elementary`
  - `Middle School`
  - `High School`
  - `Undergraduate`
  - `Graduate`
  - `Doctoral`
  - `Post-Baccalaureate Certificate`
  - `Adult Education`
  - `Professional Education`

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the academic enrollment.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PrimaryCampusId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary campus that's associated with the academic enrollment.

  This field is a relationship field.

- **Relationship Name**: PrimaryCampus
- **Relationship Type**: Lookup
- **Refers To**: Account

### PrimaryLearningFormat

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the primary learning format for the academic enrollment, such as in person, virtual, or hybrid.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the academic enrollment starts.

### StartTermId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The academic term in which the academic enrollment starts.

  This field is a relationship field.

- **Relationship Name**: StartTerm
- **Relationship Type**: Lookup
- **Refers To**: AcademicTerm

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the academic enrollment.
- **Possible values**:

  - `Active`
  - `Stopped-Out`
  - `Graduated`
  - `Withdrawn`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicEnrollmentFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicEnrollmentHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicEnrollmentShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
