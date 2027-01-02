---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac9accedf4532241b105cd008953f2e255294a9723214858208d45ba99a557a3
title: IndividualApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-individualapplication.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-individualapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d919a1cec75f71df5602491157874da9f792a69bd7a4cabf4ddcf939be1fe994
products:
  - Education
---

# IndividualApplication

Represents information about the preferences of an applicant during program enrollment. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTerm

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The academic term associated with the application.

### ApplicantEmail

-   **Type**: email
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The email address of the applicant.

### ApplicantPhone

-   **Type**: phone
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The phone number of the applicant.

### ApplicationCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Categorizes the ways an application can be processed.
-   **Possible values**:

    -   `Early Decision`
    -   `Regular Decision`

### ApplicationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of the application.
-   **Possible values**:

    -   `Graduate`
    -   `International`
    -   `Transfer`
    -   `Undergraduate`

### ApprovedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which the application was approved.

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service category of the application.
-   **Possible values**:

    -   `Education`

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact person associated with the application.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### DecisionReleaseDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when the application decision is announced.

### DueDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The last date when applicants can apply for admission.

### LearningProgram

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The learning program associated with the application.

### OpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Opportunity associated with the Individual Application.
-   **Relationship Name**: Opportunity
-   **Relationship Type**: Lookup
-   **Refers To**: Opportunity

### ProgramTermApplnTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application timeline of the program term associated with the application.

    This field is a relationship field.

-   **Relationship Name**: ProgramTermApplnTimeline
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramTermApplnTimeline

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The submission and approval status of the application.
-   **Possible values**:

    -   `Application Decision`
    -   `Canceled`
    -   `Denied`
    -   `Enrolled`
    -   `Enrollment Failed`
    -   `In Review`
    -   `Processing`
    -   `Ready For Decision`

For more information, see [IndividualApplication in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_individualapplication.htm).

