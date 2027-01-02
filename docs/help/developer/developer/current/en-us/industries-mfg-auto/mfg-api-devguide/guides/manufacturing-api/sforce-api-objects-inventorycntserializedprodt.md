---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d7574f201209ccc7ef73546aadb42925de0c3b6d87cb7eb4cb85047335d0843
title: InventoryCntSerializedProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventorycntserializedprodt.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycntserializedprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8267cd62ded852eb06d546ae736edcacb86795ff93f8ed12a7eee42027803707
products:
  - Manufacturing
---

# InventoryCntSerializedProdt

Represents a serialized product in an inventory count. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Inventory Count must be enabled.

## Fields

### InventoryCountAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The inventory count assessment that's associated with the inventory count serialized product.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountAssessment
-   **Relationship Type**: Master-detail
-   **Refers To**: InventoryCountAssessment (the master object)

### InventoryCountProductItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The inventory count product item that's associated with the inventory count serialized product.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountProductItem
-   **Refers To**: InventoryCountProductItem

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the inventory count serialized product.

### SerializedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The serialized product that is associated with the inventory count serialized product.

    This field is a relationship field.

-   **Relationship Name**: SerializedProduct
-   **Refers To**: SerializedProduct

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InventoryCntSerializedProdtFeed](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[InventoryCntSerializedProdtHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

