---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62c1f034a79fed849315188f28c2abeff46df7ee3d59bbe4b23f98155e2bade1
title: CaseProceedingInfraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseproceedinginfraction.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseproceedinginfraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04fa52ea481bf46b82b10536db3eab1b45bfa24ba78337cbc54b345def4fba68
products:
  - Public Sector
---

# CaseProceedingInfraction

Represents the association between an infraction and its corresponding case proceeding. This object is available in API version 58.0 and later.

This object has the following fields.

## Fields

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

### CaseProceedingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case proceeding associated with the case proceeding infraction record.

    This field is a relationship field.

-   **Relationship Name**: CaseProceeding
-   **Relationship Type**: Master-detail
-   **Refers To**: CaseProceeding

### InfractionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The infraction associated with the case proceeding record.

    This field is a relationship field.

-   **Relationship Name**: Infraction
-   **Relationship Type**: Lookup
-   **Refers To**: RegulatoryCodeViolation

### InfractionReportingReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The conditions that caused the case proceeding infraction record.

### InfractionReportingType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The proofs that led to the case proceeding infraction record.
-   **Possible values**:

    -   `Exhibit`
    -   `Piece of Evidence`
    -   `Proof`
    -   `Token`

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
-   **Description**: The name of the case proceeding infraction record.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the case proceeding infraction record.
-   **Possible values**:

    -   `Disqualified`
    -   `Qualified`
