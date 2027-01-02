---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9356466a8bb60723922482a65b5f90162e855ba78cf373d2c1128781ffbedefd
title: FlexibleHierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-flexiblehierarchy.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-flexiblehierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db8583aafcfc0a68b739ef13486e1198b7ba15bc7db9a107d2a43d60a09bce18
products:
  - Financial Services
---

# FlexibleHierarchy

Represents the structure and hierarchy of relationships among individuals or entities within an organization or between organizations. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This is a standard object and is available only when you turn on the Flexible Hierarchies setting.

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Three-letter ISO currency code associated with the hierarchy.
-   **Default value**: `USD`
-   **Possible values**:

    -   `INR`—Indian Rupee
    -   `USD`—U.S. Dollar

### EffectiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when this hierarchy becomes effective.

### EffectiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when this hiearchy remains effective.

### HierarchyTypeReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The hierarchy type associated with the flexible hierarchy.

    This field is a relationship field.

-   **Relationship Name**: HierarchyTypeReference
-   **Refers To**: RelationshipGraphDefinition

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the hierarchy is active (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the flexible hierarchy record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RootRecord

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the record that's the root of this hierarchy.

### RootRecordObject

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name of the object that's the root of this hierarchy.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of this record in an external system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the external system this record was obtained from.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the current state of the hierarchy in its lifecycle.
-   **Possible values**:

    -   `Draft`
    -   `Invalid`
    -   `InValidation`
    -   `Valid`

### ValidationError

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The error message generated while validating the structure of this hierarchy.

