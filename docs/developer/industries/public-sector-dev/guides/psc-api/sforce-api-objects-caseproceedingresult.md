---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c791b0db70f5be6d2035c87afa79576aba0747fe4b02c0d8c5b91aaa098b6a7a
title: CaseProceedingResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseproceedingresult.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseproceedingresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e68a2ce679932c9e25f6c8d1c6842b06f264a926fe465bf8180971020220e9
products:
  - Public Sector
---

# CaseProceedingResult

Represents the outcome of a legal case for a participant.  This object is available in API version 58.0 and later.

This object has the following fields.

## Fields

### CaseProceedingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case proceeding associated with the case proceeding result record.

    This field is a relationship field.

-   **Relationship Name**: CaseProceeding
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceeding

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the case proceeding result record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**:

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Confirmed`
    -   `Temporary`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Care Plan`
    -   `Enforcement Action`
    -   `Episode`
