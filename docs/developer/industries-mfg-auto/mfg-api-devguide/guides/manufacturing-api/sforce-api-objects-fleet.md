---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b76f10da7cfffdea7b0b20b744ecb5ca3ca6f448aa9817181cc4384082776a3
title: Fleet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-fleet.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cf4272d0ae56f80c1faabb1b850d628a93f2063d112546e11ff4e8d06f9d588
products:
  - Manufacturing
---

# Fleet

Represents a group of assets used in commercial, service, or transport operations in the manufacturing industry. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveAssetCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The total number of assets associated with a fleet record. This field shows a rolled-up value based on the number of Fleet Asset records in Active status associated with a Fleet record.

    This field is a calculated field.


### CurrentOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The current owner of the fleet.

    This field is a relationship field.

-   **Relationship Name**: CurrentOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when a fleet is operational.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when a fleet is operational.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the location that the fleet is associated with.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Relationship Type**: Lookup
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of a fleet record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or user group who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentFleetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent fleet that a fleet record is part of in a hierarchy.

    This field is a relationship field.

-   **Relationship Name**: ParentFleet
-   **Relationship Type**: Lookup
-   **Refers To**: Fleet

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of a fleet record.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of a fleet record.
-   **Possible values**:

    -   `Commercial`
    -   `Employee`
    -   `Executive`
    -   `Material`

