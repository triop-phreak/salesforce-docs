---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c33c24221d9c5f9b384bd51e0108d2b31a4eb7db9d592854f9ddc044a014cd9
title: AcademicEnrollmentCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicenrollmentcatalog.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicenrollmentcatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4e081bf31e5ed46fa0839355e03d55b1323ac3365f2ae3b7f0eabe6ac3c51a0
products:
  - Education
---

# AcademicEnrollmentCatalog

Represents an academic catalog whose requirements and rules apply to a learner's academic enrollment during a specific period. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicCatalogId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic catalog that's associated with the academic enrollment catalog.

  This field is a relationship field.

- **Relationship Name**: AcademicCatalog
- **Relationship Type**: Lookup
- **Refers To**: AcademicCatalog

### AcademicEnrollmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic enrollment that's associated with the academic enrollment catalog.

  This field is a relationship field.

- **Relationship Name**: AcademicEnrollment
- **Relationship Type**: Lookup
- **Refers To**: AcademicEnrollment

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the association between the academic catalog and the academic enrollment ends.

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
- **Description**: The name of the academic enrollment catalog.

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
- **Description**: The date when the association between the academic catalog and the academic enrollment starts.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the association between the academic catalog and the academic enrollment.
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicEnrollmentCatalogFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicEnrollmentCatalogHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicEnrollmentCatalogShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
