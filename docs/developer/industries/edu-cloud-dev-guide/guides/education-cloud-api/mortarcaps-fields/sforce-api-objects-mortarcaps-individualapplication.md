---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbcb823e08a861b4c4e3798a5750b2621ff71f55cfbece497d5cd031ec966c36
title: IndividualApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-individualapplication.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-individualapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efc5aff9d2d78a638fd4a46c1347fc38db275f15de8ea71add1fc9015d0a926
products:
  - Education
---

# IndividualApplication

Represents an application form submitted by an individual or organization. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### ApplicationSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the source channel through which the individual application was submitted.

### StatusDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the current status of the individual application took effect.

### IsPriorLearner

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the applicant has previously studied at the institution (true) or not (false).

### PriorLearnerIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learner identifier assigned to the applicant during their prior enrollment at the institution.

### StudyReason

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the primary reason why the applicant pursues enrollment at the institution.

### ApplicationSourceCountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country of the application source from which the individual application originated.

    This field is a relationship field.

-   **Relationship Name**: ApplicationSourceCountry
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### ApplicationSourceIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the application source organization.

### ApplicationSourceName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the application source organization.

### ApplicationSourceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of application source.

### PreferredCountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where the applicant prefers the learning program to be offered.

    This field is a relationship field.

-   **Relationship Name**: PreferredCountry
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### PreferredAttendanceMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the applicant's preferred attendance mode.
-   **Possible values**:

    -   `In person`
    -   `Virtual`
    -   `Hybrid`

### PreferredStudyMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the applicant's preferred study mode.
-   **Possible values**:

    -   `01`—01 - Full-time
    -   `02`—02 - Part-time
    -   `03`—03 - Full-time or part-time
    -   `04`—04 - Not applicable

