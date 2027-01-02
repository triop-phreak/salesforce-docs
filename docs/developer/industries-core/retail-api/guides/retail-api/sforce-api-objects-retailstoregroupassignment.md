---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72a0d555d7c66cabda731e6425b9a1b3df4b975509012b608befd6f0adfcf88e
title: RetailStoreGroupAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-retailstoregroupassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-retailstoregroupassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b72af0e0e05312d850a6f49a03f01284e57e0342c8a4cefad1eb81fd3ddb7dc0
products:
  - Consumer Goods
---

# RetailStoreGroupAssignment

Represents a junction between a retail store and a retail store group. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Currency used for a retail store.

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
-   **Description**: Unique identifier for the store.

### PriorityOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order in which a store and store group assignment takes precedence over another assignment of the same store to another store group.

### RetailLocationGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The retail store group associated with the record.

    This is a relationship field.

-   **Relationship Name**: RetailLocationGroup
-   **Relationship Type**: Lookup
-   **Refers To**: RetailLocationGroup

### RetailStoreId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The retail store associated with the record.

    This is a relationship field.

-   **Relationship Name**: RetailStore
-   **Relationship Type**: Lookup
-   **Refers To**: RetailStore

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[RetailStoreGroupAssignmentFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[RetailStoreGroupAssignmentHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.

