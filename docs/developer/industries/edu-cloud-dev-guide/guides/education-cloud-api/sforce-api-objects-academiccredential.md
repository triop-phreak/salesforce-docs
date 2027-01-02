---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bc83d0a400ee00211493146d2650089f5daed9a261fb6f3ea207ff25f3151d2
title: AcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16cd508c151c45e3cc179ee3e32792ccafd31b238b9a7d1b82615cecddc25fe0
products:
  - Education
---

# AcademicCredential

A credential which can be earned by learners. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IssuerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account of the issuer institution associated with the Academic Credential.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Academic Credential.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of Academic Credential.
-   **Possible values**:

    -   `Associate Degree`
    -   `Bachelor's Degree`
    -   `Badge`
    -   `Doctoral Degree`
    -   `Certificate`
    -   `Master's Degree`
    -   `Secondary Diploma`

