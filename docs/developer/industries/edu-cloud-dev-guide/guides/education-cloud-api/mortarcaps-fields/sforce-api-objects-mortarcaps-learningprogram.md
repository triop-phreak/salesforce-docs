---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fca012734f58cc57ecce99740aab4810c980a15b72118a8a1b86f0cbadefa5e
title: LearningProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learningprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learningprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbc423dd3a7d2efe6303beae33ec603c1ebdff0af76671b290c4cb5e0bc871f1
products:
  - Education
---

# LearningProgram

Represents information about one or more trainings in a program that’s required to obtain a credential.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### ResponsiblePersonId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The contact who is the primary person responsible for the learning program.

    This field is a relationship field.

-   **Relationship Name**: ResponsiblePerson
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### EducationLevel

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the level of the learning program, based on the institution's classification system.
-   **Possible values**:

    -   `High School Diploma`
    -   `Some College No Degree`
    -   `Associate's Degree`
    -   `Bachelor's Degree`
    -   `Master's Degree`
    -   `Doctorate Degree`
    -   `No Formal Education`

### ProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the administrative classification of the learning program.
-   **Possible values**:

    -   `Award`
    -   `NonAward`—Non-Award
    -   `Joint`
    -   `StudyAbroad`—Study Abroad

### IsCombinedProgram

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the learning program is a combined program (true) or not (false). A combined program is designed to lead to a single combined credential or to meet the requirements of multiple credentials.

### IsVocationalTraining

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the learning program is designed to develop workplace-relevant skills and competencies (true) or not (false).

### Occupation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the primary occupation typically associated with graduates of the learning program.
-   **Possible values**:

    -   `Actor or Entertainer`
    -   `Architect or Urban Planner`
    -   `Artist`
    -   `Business (Clerical)`
    -   `Business Executive (Management, Administrator)`
    -   `Business Owner or Proprietor`
    -   `Business Salesperson or Buyer`
    -   `Clergy (Minister, Priest)`
    -   `Clergy (Other Religious)`
    -   `Clinical Psychologist`
    -   `College Administrator or Staff`
    -   `College Teacher`
    -   `Computer Programmer or Analyst`
    -   `Conservationist or Forester`
    -   `Dentist (Including Orthodontist)`
    -   `Dietitian or Nutritionist`
    -   `Engineer`
    -   `Farmer or Rancher`
    -   `Foreign Service Worker (Including Diplomat)`
    -   `Homemaker (Full-Time)`
    -   `Interior Decorator (Including Designer)`
    -   `Lab Technician or Hygienist`
    -   `Laborer`
    -   `Law Enforcement Officer`
    -   `Lawyer (Attorney) or Judge`
    -   `Military Service (Career)`
    -   `Musician (Performer, Composer)`
    -   `Nurse`
    -   `Optometrist`
    -   `Pharmacist`
    -   `Physician`
    -   `Policymaker or Government`
    -   `School Counselor`
    -   `School Principal or Superintendent`
    -   `Scientific Researcher`
    -   `Skilled Trades`
    -   `Social, Welfare, or Recreation Worker`
    -   `Teacher or Administrator (Elementary)`
    -   `Teacher or Administrator (Secondary)`
    -   `Therapist (Physical, Occupational, Speech)`
    -   `Veterinarian`
    -   `Writer or Journalist`
    -   `Other`

### StudyMode

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the available study modes for the learning program.
-   **Possible values**:

    -   `01`—01 - Full-time
    -   `02`—02 - Part-time
    -   `03`—03 - Full-time or part-time
    -   `04`—04 - Not applicable

