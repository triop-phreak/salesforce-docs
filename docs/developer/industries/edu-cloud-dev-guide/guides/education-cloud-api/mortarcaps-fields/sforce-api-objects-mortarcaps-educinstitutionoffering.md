---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873f9e901ac34c2e9cbcc4ae060c4df1a05ad3df8a00b3c309afe685130889f5
title: EducInstitutionOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-educinstitutionoffering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-educinstitutionoffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12622a77b555ca8232c8b124cc81d1d4fb39876ee9fcc3e66805e2fd3facdf80
products:
  - Education
---

# EducInstitutionOffering

Represents a junction between an institution's account and other objects, such as program, learning program, and academic term. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The position of the learning program in the institution offering, used to order multiple programs in a package.

### StudyMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the study mode of the institution offering.
-   **Possible values**:

    -   `01`—01 - Full-time
    -   `02`—02 - Part-time
    -   `03`—03 - Full-time or part-time
    -   `04`—04 - Not applicable

### CampusOperationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of campus operation arrangement for the institution offering.

