---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d75dc46fe2fc24f448c034a2a3d8da8edf6a2e688c3fea26984365c0a4de821
title: LearningProgramPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningprogramplan.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogramplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c60cf76d936d8d047bbbd651fe3cf1d876c273eaebe8844e13fe2354cb31d77
products:
  - Education
---

# LearningProgramPlan

Represents details of a plan that’s created to execute a Learning Program.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the Learning Program Plan became active.

### ActiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date after which the Learning Program Plan is inactive.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of the Learning Program Plan.

### DraftPlanContent

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The draft content related to the Learning Program Plan saved by the user in the Program Plan Builder. For example, a draft about Learning Program Plan Requirements, Learning Achievements, and so on.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the Learning Program Plan is active or not.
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

### LearningProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learning Program associated with the Learning Program Plan.

    This field is a relationship field.

-   **Relationship Name**: LearningProgram
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgram

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### MinimumProgramGradePointAvg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum cumulative GPA that's required to complete the program.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Learning Program Plan.

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account of the institution that provides the Learning Program Plan.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### VersionNumber

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the version of the Learning Program Plan.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningProgramPlanHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

