---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdf23cb48d1781b5589751133637727efa8ad09b0f3e1cf804bf254b588f31fa
title: InventoryCountProductItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventorycountproductitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountproductitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 800a4b3aa5d163fb0f810ecf37154dfd8e903ec67d1566f9a321f45e22dbf261
products:
  - Manufacturing
---

# InventoryCountProductItem

Represents the inventory count of a product at a location. Inventory Count Product Item is a child object of Inventory Count. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Inventory Count must be enabled.

## Fields

### ActualEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned end date for counting the product's inventory.

### ActualQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual quantity of the product's inventory.

### ActualStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual start date for counting the product's inventory.

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person who counts the product's inventory.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Assignee
-   **Refers To**: User

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A comment, note, or instruction that gives additional context for the count of the product's inventory.

### DiscrepancyReasonType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of reason for the discrepancy in the actual quantity and the expected quantity.

### ExpectedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected quantity of the product's inventory.

### InventoryAccuracy

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The actual quantity, expressed as a percentage of the expected quantity.

    This field is a calculated field.


### InventoryCountAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The inventory count assessment that's associated with the inventory count product item.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountAssessment
-   **Relationship Type**: Master-detail
-   **Refers To**: InventoryCountAssessment (the master object)

### InventoryCountPlanItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The inventory count plan item that's associated with the inventory count product item.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountPlanItem
-   **Refers To**: InventoryCountPlanItem

### IsBlindCount

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the expected inventory quantity is hidden from the assignee when they count the inventory (true) or not (false).
-   **Default value**: `false`

### IsSerializedProduct

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the product being counted is serialized (true) or not (false).
-   **Default value**: `false`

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
-   **Description**: Name of the inventory count product item.

### PlannedEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The planned end date for counting the product's inventory.

### PlannedStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The planned start date for counting the product's inventory.

### Product

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The product that's associated with the inventory count product item.

### ProductItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product item that's associated with the inventory count product item.

    This field is a relationship field.

-   **Relationship Name**: ProductItem
-   **Refers To**: ProductItem

### QuantityUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unit of measure of the expected and actual quantities of the inventory count product item.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the inventory count product item.
-   **Default value**: `Assigned`
-   **Possible values**:

    -   `Assigned`
    -   `Complete`
    -   `In_Progress`—In Progress
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InventoryCountProductItemFeed](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[InventoryCountProductItemHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

