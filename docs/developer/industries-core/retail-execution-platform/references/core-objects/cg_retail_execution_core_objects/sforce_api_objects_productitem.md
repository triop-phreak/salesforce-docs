---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7738c569ae6dc4696ece834ed1dffe1e9a4babd3571bbc924f9d0d0dc185e8f3
title: ProductItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productitem.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c80cc24b9ea460ffe1f8e28081ecb080ca3bfbc9b64bbcd010def6448c8fe24
products:
  - Consumer Goods
---
# ProductItem

Represents the stock of a product at a particular inventory location, such as a warehouse or a distribution lot. Product item records represent your inventory. A product item is associated with an inventory location and stores the quantity of products at that location.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsProduct2Serialized

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Specifies if the product associated with the product item is a serialized product (true) or not (false). The default value is false .

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when the product item was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when the product item was last viewed.

### LocationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Location associated with the product item. This usually indicates where the product item is stored.

This is a relationship field.

**Relationship Name:** Location

**Relationship Type:** Lookup

**Refers To:** Location

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The product item’s owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### Product2Id

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Product associated with the product item, which represents the type of product in your inventory.

This is a relationship field.

**Relationship Name:** Product2

**Relationship Type:** Lookup

**Refers To:** Product2

### ProductItemNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** (Read Only) Auto-generated number identifying the product item.

### ProductName

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** A name for the product item. Try to select a name that indicates what is being stored where; for example, Batteries in Warehouse A.

### QtyStateRefreshDate

**Type:** dateTime

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date and time when the quantity status of the product item was last updated. The date only changes when the quantity status changes, not when the on-hand quantity changes.

### QuantityAllocated

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of product items that are allocated but not yet shipped.

### QuantityAvailable

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of product items that are currently available in inventory.

### QuantityDamaged

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of product items that are damaged.

### QuantityInTransit

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of product items that are currently in transit between locations.

### QuantityIncoming

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The total quantity of the product item that is incoming, rolled up across all incoming states such as in transit or on order.

### QuantityOnHand

**Type:** double

**Properties:** Create, Filter, Sort, Update

**Description:** The quantity at the location. If you want to add a serial number, this value must be 1.

### QuantityOnHold

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

### QuantityOrdered

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of product items that are ordered from suppliers but not yet received.

### QuantitySoftReserved

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The quantity of the product item reserved by inventory item reservations.

### QuantityUnitOfMeasure

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Units of the product item; for example, kilograms or liters. Quantity Unit of Measure picklist values are inherited from the Quantity Unit of Measure field on products.

Possible values are:

-   `Each`

### QuantityUnusable

**Type:** double

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The total quantity of the product item that is unusable, rolled up across all unusable states such as damaged, expired, lost, or stolen.

### SerialNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A unique number for identification purposes. If you want to enter a serial number, the Quantity on Hand must be 1.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductItemHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ProductItemOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ProductItemShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
