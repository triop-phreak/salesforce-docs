---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ec04acda9aac1dccb73d8ff1212f206e48171c991a43052eb4537a55964960
title: PreliminaryApplicationRef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-preliminaryapplicationref.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-preliminaryapplicationref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0f1a1e3edfae45b25617afd5b98c0528411ce4e4d6126aca25dbbfa6cc7ad75
products:
  - Education
---

# PreliminaryApplicationRef

Represents details about saved applications. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact record associated with the person who submitted the application.

    This field is a relationship field.

-   **Relationship Name**: Applicant
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### ApplicationCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the category of the application based on the admission decision period.
-   **Possible values**:

    -   `Early Decision`
    -   `Regular Decision`

### ApplicationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Business License Application`
    -   `Business Prescreening`
    -   `Individual Application`
    -   `Public Complaint`

### ProgramTermApplnTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program term application timeline associated with the preliminary application reference record.

    This field is a relationship field.

-   **Relationship Name**: ProgramTermApplnTimeline
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramTermApplnTimeline

### SubmissionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the application was submitted.

### SubmittedByContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact who submits an application.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

For more information, see [PreliminaryApplicationRef in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_preliminaryapplicationref.htm).

