---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebfbf932f1502a00cc0d998a1781ad37ffa6f0a715ea8a2c0a19c62b2310e53c
title: CareDeterminantType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/api/objects/sforce-api-objects-caredeterminanttype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caredeterminanttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5b4ba0661f73ff97cc1ddbb14cd8985589dc7ef1b1e003ee6e8623db64df134
products:
  - Life Sciences
---

# CareDeterminantType

Represents the standard, defined list of determinants of health maintained by an organization, including the domain and type. Available in API version 45.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: Description of the determinant.

### Domain

-   **Type**: picklist
-   **Properties**: Filter, Group, Sort
-   **Description**: The domain for the determinant.
-   **Possible values**:

    -   Access to health care
    -   Child care
    -   Clothing
    -   Education
    -   Employment
    -   Finances
    -   Food
    -   General (non-specific)
    -   Housing
    -   Immigration/Migration
    -   Incarceration
    -   Primary Language
    -   Race/Ethnicity
    -   Residential Address
    -   Safety
    -   Social Connections/Isolation
    -   Stress
    -   Transportation
    -   Utilities
    -   Veteran Status

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether this care determinant type is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the care determinant type.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Type

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The type of determinant.
-   **Possible values**:

    -   Social
    -   Behavior
    -   Genetics

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [CareDeterminantTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 60.0)

    - : Change events are available for the object.

- [CareDeterminantTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareDeterminantTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CareDeterminantTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CareDeterminantTypeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

