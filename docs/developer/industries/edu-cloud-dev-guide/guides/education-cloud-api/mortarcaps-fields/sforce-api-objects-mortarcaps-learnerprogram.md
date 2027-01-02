---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c7901f29440cdcd735083c1f685d468137895d6fa28377b12ffb88f3396f42d
title: LearnerProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learnerprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learnerprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5da1675acfb31913f276c46809d1de8a12443a8113ef8a29579b26948bbde20
products:
  - Education
---

# LearnerProgram

Represents details of a Learning Program Plan that's created for a learner. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### DurationExtension

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total duration extension granted to the learner beyond the standard maximum program length.

### DurationExtensionUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the duration extension.
-   **Possible values**:

    -   `Credit Hours`
    -   `Clock Hours`
    -   `No Credit`
    -   `Continuing Education Units`
    -   `Other`
    -   `Months`
    -   `Years`

