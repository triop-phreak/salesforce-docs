---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddebde372e11bef71a32659274a0d3bd408bd69b1173f18bbdbb8a00f3c3032f
title: ProductInventoryBatchSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productinventorybatchsearchfield.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productinventorybatchsearchfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39b410759417d7c0f473bb4b81ec1d6048a5eee5eea88d4da980315347f7da7b
products:
  - Manufacturing
---

# ProductInventoryBatchSearchableField

Represents production batch data used for inventory search, including batch item details for a specific location. This data serves as the basis for Criteria-Based and Filter Search, which combines batch details with standard inventory dimensions. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### BatchUniqueIdentificationNumber

-   **Type**: text
-   **Properties**: Filter, Group, Sort
-   **Description**: The unique identification number of the batch.

### BatchItemRemainingQuantity

-   **Type**: double
-   **Properties**: Filter, Group, Sort
-   **Description**: The quantity of the product items remaining in the batch.

### Product2

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The product record associated with the record.

### ProductName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the product related to a product item.

### TotalQuantityUnitOfMeasure

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: Specifies the unit of measure for the total quantity at location.

### ProductItem

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product item record associated with the record.

### BusinessBrand

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The business brand record associated with the record.

### BusinessBrandName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the business brand of a product item.

### MakeName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The make name of a product item.

### ModelName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The model name of a product item.

### ModelYear

-   **Type**: ind
-   **Properties**: Filter, Group, Sort
-   **Description**: The model year of a product item.

### ProductCode

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The product code for identifying a product item.

### IsBatchItemActive

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the product batch item status is active.

### IsProductSerialized

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the product related to a product item is a serialized product (true) or not (false).

### UniversalProductCode

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The universal product code that's used to track the product item.

### ManufacturerPartNumber

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The unique number assigned by the manufacturer to identify a product item.

### ProductName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the product related to a product item.

### ProductBatchItemAssignee

-   **Type**: reference
-   **Properties**: Create, Nillable, Update
-   **Description**: The assignee associated with the product batch item.

### ProductDescription

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of a product item.

### ProductFamily

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: Specifies the product family to which a product item belongs.

### ProductLineCode

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The product line category of a product item.

### ProductCategoryCode

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The product category code of a product item.

### ProductManufacturerName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the manufacturer that manufactured a product item.

### ProductVersionName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The version name of a product item.

### HarmonizedSystemCode

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The harmonized system code that's assigned to the product item.

### IsEnvrPrtcRegCompliant

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the product item is compliant with environment protection regulations (true) or not (false).

### InventoryLocation

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The location record associated with the record.

### InventoryLocationCoordinates

-   **Type**: location
-   **Properties**: Filter, Group, Sort
-   **Description**: The latitude and longitude of the inventory location.

### InventoryLocationName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name inventory location for a product item.

### InvLocationCoord

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The latitude and longitude coordinates of an inventory location for a product item.

### InventoryLocationType

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The type of an inventory location for a product item.

### ParentInventoryLocation

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The parent inventory location associated with the record.

### ParentInventoryLocationName

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The name of the parent inventory location for a product item.

### ParentInventoryLocationType

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The type of the parent inventory location for a product item.

### Account

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The account associated with the record.

### AccountName Batch

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the account related to a product item.

### ProductionBatch

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The batch associated with the product item record.

### BatchName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of batch related to a product item.

### BatchIdentificationNumber

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The unique identification number of the batch.

### BatchCreatedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the batch is created.

### BatchManufacturedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The manufactured date and time for the batch.

### BatchExpirationDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the batch expires. .

### BatchCreationLocation

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The batch creation location associated with the batch.

### BatchCreationLocationName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the location where the batch is created.

### BatchManufacturingLocation

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The manufacturing location record associated with the batch.

### BatchManufacturingLocationName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The manufacturing location of the batch.

### IsBatchActive

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the batch status is active(true) or not (false).

### BatchOriginType

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: Specifies the orgin type of the batch.

### ProductBatchItem

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The product item associated with the batch.

### ProductBatchItemName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the product item associated with the batch.

### ProductBatchItemQuantity

-   **Type**: double
-   **Properties**: Filter, Group, Sort
-   **Description**: The quantity of the product items in the batch.

### IsProductBatchItemActive

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the product batch item status is active(true) or not (false).

### ProductBatchItemAssignee

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The assignee associated with the product batch item.

### ProductBatchItemAssigneeName

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the assignee associated with the product batch item.

## Associated Object

This object has the following associated object. Unless noted, it is available in the same API version as this object.

**[AccountForecastChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

