---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2d66d83ebb410eb698284939a4f0f0f2958c7b9eca261f9cd21ec039a71f3dc
title: InventoryCountPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventorycountplanitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7fe21d2771580affc3ee09147a416dc3e9a3750dce30994b1c15bd155c15d91
products:
  - Manufacturing
---

# InventoryCountPlanItem

Represents a product in an inventory plan. Inventory Count Plan Item is the child object of Inventory Count Plan. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Inventory Count must be enabled.

## Fields

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The assignee who's scheduled to count the product's inventory.

    This field is a relationship field.

-   **Relationship Name**: Assignee
-   **Refers To**: User

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A comment, note, or instruction that gives additional context for the plan to count the product's inventory.

### InventoryCountPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The inventory count plan associated with the inventory count plan item.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: InventoryCountPlan (the master object)

### IsBlindCount

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the expected inventory quantity is hidden from the assignee when they count the inventory (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LocationId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The location associated with the inventory count plan item.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the inventory count plan item.

### ProductReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product associated with the inventory count plan item.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ProductReferenceRecord
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InventoryCountPlanItemFeed](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[InventoryCountPlanItemHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

