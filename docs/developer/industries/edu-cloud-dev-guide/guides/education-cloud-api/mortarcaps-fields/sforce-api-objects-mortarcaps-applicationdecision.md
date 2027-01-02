---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 812f8b648cf92d956094b9c1bd4f2fe9d864063cbb0da514916cd014bee12e05
title: ApplicationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-applicationdecision.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-applicationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be465ec4a66a67605335579b4a1754489fc1a8a606b5bfc8ed55b2ff721f7d0b
products:
  - Education
---

# ApplicationDecision

Represents a final decision performed for the specified Application. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### StudyMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the study mode of the admitted applicant.
-   **Possible values**:

    -   `01`—01 - Full-time
    -   `02`—02 - Part-time
    -   `03`—03 - Full-time or part-time
    -   `04`—04 - Not applicable

### ApplicantDecisionExpiryDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the applicant's response window to the application decision expires.

### ApplicantDecisionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the applicant responded to the application decision.

