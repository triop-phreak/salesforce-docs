---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0afffe6e1c2c17fe6d798c9aa2d45818f712f4c94933f5777d8baaf26021cc93
title: AcademicTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicterm.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9def54bd857ea2dad062c9390e5894fff5c70d2f7b900a64b4c903039dcdefc
products:
  - Education
---

# AcademicTerm

Defines an academic period which may hold other more defined time periods within it to create a specific time for reporting and offerings. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicCatalogId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic catalog related to the academic term.

    This field is a relationship field.

-   **Relationship Name**: AcademicCatalog
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicCatalog

### AcademicYearId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic year that's associated with the Academic Term.

    This field is a relationship field.

-   **Relationship Name**: AcademicYear
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicYear

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Academic Term.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the Academic Term ends.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Academic Term is active (true) or not (false).
-   **Default value**: `false`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LateRegistrationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the applications are considered as late submissions.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RegistrationCloseDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date for the students to register for the Academic Term.

### RegistrationOpenDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the students can begin to register for the Academic Term.

### Season

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the season related to the Academic Term.
-   **Possible values**:

    -   `Fall`
    -   `Spring`
    -   `Summer`
    -   `Winter`

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the Academic Term starts.

