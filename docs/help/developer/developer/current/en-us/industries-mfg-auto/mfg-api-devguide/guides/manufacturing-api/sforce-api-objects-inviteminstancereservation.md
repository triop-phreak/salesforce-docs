---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4a60480ae13b39298c61d442ba68fb8696d45a396cd3fa245e3446fa8808130
title: InvItemInstanceReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inviteminstancereservation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inviteminstancereservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0834861e4086432c6ddbda565e051f58ec13da13e993d33bfdbad8375fff7421
products:
  - Manufacturing
---

# InvItemInstanceReservation

Represents the inventory reservation for a specific item instance for a given item reservation source. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InventoryItemReservationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The item reservation associated with a specific unit.

  This field is a relationship field.

- **Relationship Name**: InventoryItemReservation
- **Relationship Type**: Master-detail
- **Refers To**: InventoryItemReservation (the master object)

### InvBatchItemReservationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The batch item reservation that the serialized product is reserved under. This field is blank for serialized products that aren't batch-managed.

  This field is a relationship field.

- **Relationship Name**: InvBatchItemReservation
- **Refers To**: InventoryBatchItemReservation

### IsAutoReserved

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the reservation was automatically generated or manually entered by a user.
- **Default value**: `false`

### ItemInstanceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The item instance that represents the specific product being reserved.

  This field is a polymorphic relationship field.

- **Relationship Name**: ItemInstance
- **Refers To**: SerializedProduct

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the inventory item instance reservation.

### ProductBatchItemId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The product batch item that the serialized product belongs to. The system sets this value.

  This field is a relationship field.

- **Relationship Name**: ProductBatchItem
- **Refers To**: ProductBatchItem

### ProductItemId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The product Item associated with the serialized product.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Refers To**: ProductItem

### ReservationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the inventory was reserved.

### ReservationItemSourceId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The order line item for which the reservation is created.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReservationItemSource
- **Refers To**: OrderItem, ReturnOrderLineItem, WorkOrderLineItem

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the serialized product inventory reservation.
- **Default value**: `ReservationInProgress`
- **Possible values**:

  - `CancellationInProgress`
  - `Cancelled`
  - `ReservationFailed`
  - `ReservationInProgress`
  - `Reserved`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InvItemInstanceReservationHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.
