---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf1b839b18abb44221f46d778045a14b8e6de1696c2eb5aa22de9b69efe1dac7
title: LearnerProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-learnerprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-learnerprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28aa69681033edaf0653a2fa22aba0da0d5dfdc2a9360e8d4b5f7906349b37d
products:
  - Education
---

# LearnerProgram

Represents details of a Learning Program Plan that's created for a learner. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### EndReason

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The reason that the learning program ended.
-   **Possible values**:

    -   `01`—01 - Left and awarded credit or a qualification
    -   `03`—03 - Transferred to another provider
    -   `05`—05 - Death
    -   `11`—11 - Other (left but without being awarded credit or a qualification)
    -   `12`—12 - Transferred out as part of collaborative supervision arrangements
    -   `98`—98 - Left but award of credit or a qualification not yet known

### FeeEligibility

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the learner's eligibility to pay home, devolved administration, or international fees.
-   **Possible values**:

    -   `01`—01 - Eligible to pay home fees
    -   `02`—02 - Not eligible to pay home fees
    -   `03`—03 - Eligibility to pay home fees not assessed

### IncomingExchangeStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the learner's status as an incoming exchange learner.
-   **Possible values**:

    -   `01`—01 - Incoming ERASMUS+ student
    -   `02`—02 - Other incoming exchange or visiting student
    -   `03`—03 - Incoming reciprocal Turing Scheme student
    -   `04`—04 - Taith

### IttEmployingSchlIdentifier

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ID of the school that employs an Initial Teacher Training trainee.
-   **Possible values**:

    -   `900000`—900000 - Establishment outside England and Wales
    -   `900010`—900010 - Not applicable/not available

### IttEntryRoute

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the route that the learner took to enter an Initial Teacher Training program.
-   **Possible values**:

    -   `02`—02 - School Direct tuition fee
    -   `03`—03 - School Direct salaried
    -   `09`—09 - Undergraduate opt-in
    -   `10`—10 - Postgraduate teaching apprenticeship
    -   `11`—11 - Provider-led undergraduate
    -   `12`—12 - Provider-led postgraduate

### LeadSchoolIdentifier

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the lead school that's overseeing the delivery of Initial Teacher Training.

### LearnerInitiativeIdentifier

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ID of the learner initiative that's associated with the learner program.

### NhsEmployer

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the national code for the employer that's associated with National Health Service (NHS) funded learners.

### ResearchCouncilLrnrStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the learner as a UK Research and Innovation research council funded learner.
-   **Possible values**:

    -   `5002`—5002 - Arts & Humanities Research Council (AHRC)
    -   `5003`—5003 - Biotechnology & Biological Sciences Research Council (BBSRC)
    -   `5009`—5009 - Economic & Social Research Council (ESRC)
    -   `5012`—5012 - Engineering & Physical Sciences Research Council (EPSRC)
    -   `5018`—5018 - Medical Research Council (MRC)
    -   `5019`—5019 - Natural Environmental Research Council (NERC)
    -   `5022`—5022 - Science & Technology Facilities Council (STFC)
    -   `9997`—9997 - Not a Research Council student

### RsrchCouncilLrnrIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID assigned to the learner by a UK Reasearch and Innovation research council.

### StudyIntention

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the learner's intention to progress to a higher credential.
-   **Possible values**:

    -   `99999`—99999 - Not available
    -   `D0003`—D0003 - Doctorate degree that meets the criteria for a research-based higher degree
    -   `L0000`—L0000 - Masters degree that meets the criteria for a research-based higher degree

### TeacherReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The teacher reference number that's allocated to Initial Teacher Training trainees or qualified teachers associated with the learning program.

### TraineeQualifiedTchStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the qualified teacher status of the Initial Teacher Training trainee.
-   **Possible values**:

    -   `01`—01 - The student holds Qualified Teacher Status
    -   `02`—02 - The student does not hold Qualified Teacher Status

### TransferDestIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the training provider that a learner intends to transfer to after leaving the learning program.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearnerProgramHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [LearnerProgramOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [LearnerProgramShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

