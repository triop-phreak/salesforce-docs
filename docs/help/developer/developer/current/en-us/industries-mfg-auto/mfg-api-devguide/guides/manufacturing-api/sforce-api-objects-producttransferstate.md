---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c39748eace301920718a940d46374c5e4f14541c843a3418803da4263b9f77b6
title: ProductTransferState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-producttransferstate.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-producttransferstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 397041e92b5a8dd2e5a4f65c65b2b807ce1a8f92473a27513ad89854b63defa8
products:
  - Manufacturing
---

# ProductTransferState

Represents an action taken to associate a serialized product with a product transfer. The new state is a result of the action. A product transfer state record is created when serialized products are attached to the product transfer. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Action

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The action that must be performed on the inventory item.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated name of the product transfer state.

### ProductTransferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The transfer for which this inventory transaction was requested.

    This field is a relationship field.

-   **Relationship Name**: ProductTransfer
-   **Relationship Type**: Lookup
-   **Refers To**: ProductTransfer

### SerializedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The serialized product being transferred.

    This field is a relationship field.

-   **Relationship Name**: SerializedProduct
-   **Relationship Type**: Lookup
-   **Refers To**: SerializedProduct

### TransferState

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The new status for the inventory item.

