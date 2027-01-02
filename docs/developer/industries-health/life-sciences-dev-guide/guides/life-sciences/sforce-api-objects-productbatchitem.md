---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c58c122f6bc222762b764e2d542f23e0e08e2f2e475d5c7b6475ac2ae49d2ce
title: ProductBatchItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-productbatchitem.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-productbatchitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faf70c9f77adf3128f9bb93a8034c26e7eb5cb1364690b52a977c521bfc1cf61
products:
  - Life Sciences
---

# ProductBatchItem

Represents the details about the product items in each batch. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the user or group assigned to the product batch item.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Assignee
-   **Refers To**: Group, User

### ExpirationDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product batch item expires and is no longer usable.

### InitialAllocatedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The initial allocated quantity of product items in the product batch item.

### IsProductionBatchActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the production batch associated with the product batch item is active (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### LocationId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The location associated with the product batch item.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product batch item.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the product batch item record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The product associated with the product batch item.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProductItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product item associated with the product batch item.

    This field is a relationship field.

-   **Relationship Name**: ProductItem
-   **Refers To**: ProductItem

### ProductionBatchId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The production batch associated with the product batch item.

    This field is a relationship field.

-   **Relationship Name**: ProductionBatch
-   **Refers To**: ProductionBatch

### QuantityDeductedFromWeb

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of the product batch item deducted through the web interface.

### QuantityUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the unit of measure for the quantity of the product batch item.

### RemainingQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The remaining quantity of product items in the product batch item.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the product batch item.

