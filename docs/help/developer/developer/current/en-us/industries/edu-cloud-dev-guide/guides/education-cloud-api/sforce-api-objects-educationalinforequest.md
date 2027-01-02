---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b9849cd56743ff09b5f5f0e6c850cca945c9b26298c26570228a83206e3c6b8
title: EducationalInfoRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-educationalinforequest.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educationalinforequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 747a901aa714bec17db2f6444551483f3d619458d73d88a30baf9f5adb82ae40
products:
  - Education
---

# EducationalInfoRequest

Represents details about a request for information (RFI) raised by prospective students, parents, or counselors. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicDurationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic term or academic year that's associated with the Educational Information Request.

    This field is a polymorphic relationship field.

-   **Relationship Name**: AcademicDuration
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicTerm, AcademicYear

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case that's associated with the request for information.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Restricted picklist, Group, Sort, Update
-   **Description**: Specifies the category for which the Request for Information is raised.
-   **Possible values**:

    -   `Academic`
    -   `Admission`
    -   `Financial Aid`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learning that's associated with the request for information.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### OpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Opportunity associated with the Educational Info Request.
-   **Relationship Name**: Opportunity
-   **Relationship Type**: Lookup
-   **Refers To**: Opportunity

### RequesterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account of the person associated with the request for information.

    This field is a relationship field.

-   **Relationship Name**: Requester
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### SubCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the sub-category for which the Request for Information is raised.
-   **Possible values**:

    -   `Application Process`
    -   `Housing`
    -   `Program Info`
    -   `Scholarship`
    -   `Tuition Fee`

