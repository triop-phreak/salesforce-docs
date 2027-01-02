---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08f176e2ab23b1207154a9d31f06e0617f259f0374fb04e109b666330e2a2685
title: LearningProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-learningprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-learningprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a81d242a637ada669d6b751a87d17ee0a1b8cf4b3a34e7cf38274b3a8650439
products:
  - Education
---

# LearningProgram

Represents information about one or more trainings in a program that’s required to obtain a credential.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### BilingualProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of bilingual teaching credential that's associated with the program.
-   **Possible values**:

    -   `01`—01 - Course does not lead to a formal certificate in bilingual education but is designed to enable students to teach bilingually
    -   `02`—02 - Course leads to a formal certificate of bilingual education
    -   `03`—03 - Course does not lead to a formal certificate of bilingual education nor is it designed to enable students to teach bilingually

### ClosedProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of closed program that the learning program represents. A closed program is open only to a specific group of candidates.
-   **Possible values**:

    -   `01`—01 - Closed course
    -   `02`—02 - Not a closed course

### InitiativeEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the initiative associated with the learning program.

### InitiativeStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the initiative associated with the learning program.

### IsSelfPaced

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the learning program is self paced. A self-paced program enables learners to complete the program over a flexible timeframe.
-   **Default value**: `false`

### PlacementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the placement type of the learning program.
-   **Possible values**:

    -   `01`—01 - Thick sandwich
    -   `02`—02 - Thin sandwich
    -   `03`—03 - Option of thick or thin sandwich
    -   `04`—04 - Other sandwich

### ProgramInitiativeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the initiative associated with the learning program.
-   **Possible values**:

    -   `001`—001 - Abridged ITT course
    -   `004`—004 - Higher/Degree Apprenticeship
    -   `005`—005 - Postgraduate loan eligibility
    -   `020`—020 - HEFCW funded degree apprenticeship scheme
    -   `027`—027 - Place supported by the SFC's Upskilling Fund
    -   `028`—028 - Micro-credential course
    -   `029`—029 - Lifelong Learning Entitlement (LLE)
    -   `031`—031 - Artificial Intelligence and Data Science postgraduate conversion courses programme

### ReferenceIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the learning program.

### ReferenceIdentifierType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of ID associated with the learning program.
-   **Possible values**:

    -   `01`—01 - OWNCOURSEID
    -   `02`—02 - UCAS Programme ID
    -   `03`—03 - UCAS Course code

### RoleOrganizationHesaIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The HESA ID of an organization that has a delivery or funding role in the learning program.

### RoleOrganizationPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the delivery or funding role undertaken by the organization.

### RoleOrganizationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of role that the organization has in the learning program.
-   **Possible values**:

    -   `202`—202 - Delivery organisation
    -   `401`—401 - Funder

### TeacherTrainingType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of teacher training that the learning program represents.
-   **Possible values**:

    -   `01`—01 - On initial or pre-service teacher training course leading to Qualified Teacher Status or to registration as a school teacher with the General Teaching Council for Scotland or the General Teaching Council for Northern Ireland
    -   `02`—02 - On other initial teacher training course not leading to Qualified Teacher Status nor to registration as a school teacher with the General Teaching Council for Scotland or the General Teaching Council for Northern Ireland
    -   `03`—03 - INSET course
    -   `04`—04 - Other teacher training provision
    -   `05`—05 - Other Pre-ITT activity
    -   `06`—06 - Early Years Initial Teacher Training
    -   `07`—07 - Not a teacher training course

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningProgramHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

