---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c39647231c1e2e0c210d8e5ca69cecab82e38ad0f2b911e054e9685df6e06f7
title: EducInstitutionOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-educinstitutionoffering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educinstitutionoffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bcf89e4a49f1d290184e609a076b25cd99df1bc90fd4979fd0614f49025a5b5
products:
  - Education
---

# EducInstitutionOffering

Represents a junction between an institution's account and other objects, such as program, learning program, and academic term. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicCatalogId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic catalog related to the educational institution offering.

    This field is a relationship field.

-   **Relationship Name**: AcademicCatalog
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicCatalog

### AcademicTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic term related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Refers To**: AcademicTerm

### ApplicationTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application timeline related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: ApplicationTimeline
-   **Refers To**: ApplicationTimeline

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency related to the educational institution offering.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### EducInstitutionAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The institution's account related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: EducInstitutionAccount
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the institution offering.

### FieldOfStudyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The field of study related to the educational institution offering.

    This field is a relationship field.

-   **Relationship Name**: FieldOfStudy
-   **Relationship Type**: Lookup
-   **Refers To**: FieldOfStudy

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the institution offering is active (true) or not (false).
-   **Default value**: `false`

### IsPubliclySearchable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the institution offering is publicly searchable (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learning program related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: LearningProgram
-   **Refers To**: LearningProgram

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the educational institution offering.

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: Program
-   **Refers To**: Program

### ProgramTermApplnTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program term application timeline related to the institution offering.

    This field is a relationship field.

-   **Relationship Name**: ProgramTermApplnTimeline
-   **Refers To**: ProgramTermApplnTimeline

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the institution offering.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [EducInstitutionOfferingHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

