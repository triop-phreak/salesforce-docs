---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcb0922a2f41fa961c8db012b969be3f44dd800f1497bd2319056badaa29271e
title: AcademicTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academictarget.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6cb4de0cbd2af98e1c4f533f7f1df8f81abc818cb332955989b93344ff9d7dd
products:
  - Education
---

# AcademicTarget

Represents a recruiting goal for an academic term, capturing the target number of prospects, applicants, admits, or enrollees for a given target type and scope. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The academic term that's associated with the academic target.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicTerm

### AtRiskDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the academic target is considered at risk if the at-risk threshold hasn't been reached.

### AtRiskNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number below which the academic target is considered at risk.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LearningProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learning program that's associated with the academic target.

    This field is a relationship field.

-   **Relationship Name**: LearningProgram
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgram

### Name

-   **Type**: string
-   **Properties**: Filter, idLookup, Sort
-   **Description**: The name of the academic target.

### TargetNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The numeric goal for the academic target.

### TargetScope

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The scope of the academic target.
-   **Possible values**:

    -   `Overall`
    -   `Program`

### TargetType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of recruiting target for the academic target.
-   **Possible values**:

    -   `Accepts`
    -   `Admits`
    -   `Applicants`
    -   `Enrollees`
    -   `Prospects`
    -   `Registered`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who is the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcademicTargetChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [AcademicTargetFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AcademicTargetHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AcademicTargetShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

