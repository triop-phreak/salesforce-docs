---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a87e903777c653b77e9dedbda9ae7489c08aa6f86471d0f72fe0c6ba9430ddf4
title: InventoryBatchItemReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventorybatchitemreservation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorybatchitemreservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 878aabab40cb433e1a3af375a0c3502c29c8d5141d0dae4dd1fa97318ed11ef9
products:
  - Manufacturing
---

# InventoryBatchItemReservation

Represents the inventory reservation for a specific product batch associated with a given item reservation source. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InventoryItemReservationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The inventory item reservation associated with this batch reservation.

  This field is a relationship field.

- **Relationship Name**: InventoryItemReservation
- **Relationship Type**: Master-detail
- **Refers To**: InventoryItemReservation (the master object)

### IsAutoReserved

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the reservation was automatically generated or manually entered by a user.
- **Default value**: `false`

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
- **Description**: The name of the inventory batch item reservation.

### ProductBatchItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product batch item associated with the reservation, specifying the product, batch, and location details used.

  This field is a relationship field.

- **Relationship Name**: ProductBatchItem
- **Refers To**: ProductBatchItem

### ProductItemId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The product item associated with the reserved product batch item. The system sets this value.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Refers To**: ProductItem

### Quantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The quantity of the product batch item reserved.

### ReservationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time at which the inventory reservation was created.

### ReservationItemSourceId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The line item that the inventory is reserved for. The system sets this value from the parent inventory item reservation.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReservationItemSource
- **Refers To**: OrderItem, ReturnOrderLineItem, WorkOrderLineItem

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the inventory reservation.
- **Default value**: `ReservationInProgress`
- **Possible values**:
  - `CancellationInProgress`
  - `Cancelled`
  - `ReservationInProgress`
  - `Reserved`

## Usage

Create an inventory batch item reservation with the status `ReservationInProgress`. The system then updates the status.

- You can set the status to `CancellationInProgress` only when the current status is `Reserved`.
- You can't edit `Quantity` when the status is `CancellationInProgress` or `Cancelled`.
- If you change the `Quantity` of a `Reserved` record, the status changes back to `ReservationInProgress`.
- The reserved quantity must be available in the product batch item.
- You can delete a record only when its status is `Cancelled`.
- When you create or change a batch item reservation, the system adds the change to the `Quantity` of the parent inventory item reservation. It also creates a ProductItemAddlTrxn record for the product batch item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InventoryBatchItemReservationHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.
