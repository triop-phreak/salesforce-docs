---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccf496c2dae63941e6afabae41131db47af68135d54ff98a76f43a5d7c644eb1
title: ApplicationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationdecision.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f96a09311b08cd1b64716d6bc896af11c0d47b72f23a8ac82c83c1adb9cfb43
products:
  - Public Sector
---

# ApplicationDecision

Represents a final decision performed for the specified Application. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

### ApplicationDecision

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the decision for the application.
-   **Possible values**:

    -   `Award`
    -   `Deny`

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the application.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the decision provided on the application.

### DecisionAuthorityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user responsible for the application decision.

    This field is a relationship field.

-   **Relationship Name**: DecisionAuthority
-   **Relationship Type**: Lookup
-   **Refers To**: User

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the preliminary application.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PreliminaryApplicationRefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the preliminary application reference.

    This field is a relationship field.

-   **Relationship Name**: PreliminaryApplicationRef
-   **Relationship Type**: Lookup
-   **Refers To**: PreliminaryApplicationRef
