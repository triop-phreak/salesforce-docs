---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e9b9ee59888d7073b1a8e5c3bf99ca254912b7419af5fe6e1d307688a0506f3
title: CaseProceedingComplaint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseproceedingcomplaint.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseproceedingcomplaint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38a6da6f296e5d543b3230838a84e26a963eff6e24a689f4602693db298626d6
products:
  - Public Sector
---

# CaseProceedingComplaint

Represents the association between a complaint and its corresponding case proceeding. This object is available in API version 58.0 and later.

This object has the following fields.

## Fields

### CaseProceedingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case proceeding associated with the case proceeding complaint record.

    This field is a relationship field.

-   **Relationship Name**: CaseProceeding
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceeding

### ComplaintId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The complaint associated with the case proceeding record.

    This field is a relationship field.

-   **Relationship Name**: Complaint
-   **Relationship Type**: Lookup
-   **Refers To**: PublicComplaint

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the case proceeding complaint record.
