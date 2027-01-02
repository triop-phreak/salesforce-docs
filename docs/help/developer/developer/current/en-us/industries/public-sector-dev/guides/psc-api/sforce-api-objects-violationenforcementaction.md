---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5521adb4777a50303965277815003b4af7892dfc3b5738cfeb2fe7cf4320614c
title: ViolationEnforcementAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-violationenforcementaction.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-violationenforcementaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa2a22edda07220fd7e6c1c6b05db842315b9218a720cd780d061d0724b3ef8b
products:
  - Public Sector
---

# ViolationEnforcementAction

Represents the action that a regulatory authority takes to address violations. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

### CaseProceedingResultId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The outcome of a legal case for a participant.

    This field is a relationship field.

-   **Relationship Name**: CaseProceedingResult
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceedingResult

### ComplianceDueDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Last date for compliance.

### DateCreated

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Date when the action was created.

### DateResolved

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date when the action was resolved.

### DaysOpen

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Number of days the action was open.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the enforcement action.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the enforcement action.

### Priority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Priority of the enforcement action.
-   **Possible values**:

    -   `Critical`
    -   `High`
    -   `Low`
    -   `Medium`

### ResolutionNotes

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Notes related to the action resolution.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the enforcement action.
-   **Possible values**:

    -   `Open`
    -   `Resolved`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Type of the enforcement action.
-   **Possible values**:

    -   `Citation`
    -   `Citation warning`
    -   `Civil Penalty`
    -   `Corrected During Inspection`
    -   `Notice of Violation`

### ViolationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the violation.

    This field is a relationship field.

-   **Relationship Name**: Violation
-   **Relationship Type**: Master-detail
-   **Refers To**: RegulatoryCodeViolation

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ViolationEnforcementActionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ViolationEnforcementActionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

