---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf67ae6102d798cb0db9c809dcbc746676c390add8848f9b11700ef8d8318ec3
title: ProductItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hc-productitem.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-hc-productitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a6f63a7121992579ab3627ffc99e07f1f9f8fa9ea405c921787cbc5d4ac27b3
products:
  - Life Sciences
---

# ProductItem

Represents the stock of a particular product at a particular location in field service, such as all bolts stored in your main warehouse.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Field Service must be enabled.

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product item was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product item was last viewed.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Location associated with the product item. This usually indicates where the product item is stored.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The product item’s owner.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Product associated with the product item, which represents the type of product in your inventory.

### ProductItemNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: (Read Only) Auto-generated number identifying the product item.

### ProductName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: A name for the product item. Try to select a name that indicates what is being stored where; for example, Batteries in Warehouse A.

### QuantityOnHand

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The quantity at the location. If you want to add a serial number, this value must be 1.

### QuantityUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Units of the product item; for example, kilograms or liters. Quantity Unit of Measure picklist values are inherited from the Quantity Unit of Measure field on products.

### SerialNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A unique number for identification purposes. If you want to enter a serial number, the Quantity on Hand must be 1.

## Usage

Each product item is associated with a product and a location in Salesforce. If a product is stored at multiple locations, the product will be tracked in a different product item for each location.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ProductItemFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProductItemHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProductItemOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ProductItemShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

