---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 719feceb3b03c5ef7966390c6230c7a4b82f2d6cd2048ee0933d89ceac3086a1
title: ProductConsumedState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productconsumedstate.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productconsumedstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faba9aa0e8e659e9372358fd6f71a783055ef71d3f8d4a130438e0ec6e50fdb3
products:
  - Manufacturing
---

# ProductConsumedState

Represents the status of an item from your inventory that was used to complete a work order or work order line item in Field Service. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product consumed state.

### ConsumedState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The state of the consumed product.

### ProductConsumedId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product consumed that’s associated with the product consumed state.

    This field is a relationship field.

-   **Relationship Name**: ProductConsumed
-   **Relationship Type**: Lookup
-   **Refers To**: ProductConsumed

### SerializedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The serialized product that’s associated with the product consumed state.

    This field is a relationship field.

-   **Relationship Name**: SerializedProduct
-   **Relationship Type**: Lookup
-   **Refers To**: SerializedProduct

