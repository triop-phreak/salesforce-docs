---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d78dacef4a5ecf9e58ab12089c17dadab2f656e115f4a8e583500adc4c569649
title: Manufacturing Cloud Fields on InventoryItemReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventoryitemreservation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventoryitemreservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e5943faf40b52c39d013780e25f0fbd4fa8fd92db187c0671b3f8cd0e93b0ba
products:
  - Manufacturing
---

# Manufacturing Cloud Fields on InventoryItemReservation

Represents an inventory item reservation for a specific product and location. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search(),` `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if a B2B Commerce, D2C Commerce, B2C Commerce or Salesforce Order Management license is enabled.

**See Also**

- [_Object Reference for the Salesforce Platform_: InventoryItemReservation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryitemreservation.htm)

## Fields

### ProductItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The product item record specifying the product and location details used in the allocation.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Refers To**: ProductItem

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the inventory reservation.
- **Default value**: `ReservationInProgress`
- **Possible values**:
  - `CancellationInProgress`
  - `Cancelled`
  - `ReservationInProgress`
  - `Reserved`

### ReservationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the inventory was reserved.

### IsAutoReserved

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the reservation was created automatically by the system (`true`) or manually (`false`).
- **Default value**: `false`

## Usage

For serialized and batch-managed products, the reservation quantity is the total of its child records. A new reservation starts with a `Quantity` of 0 and increases as you add child records.

- For serialized products, the child records are InvItemInstanceReservation records. Each record adds 1 to the reservation quantity.
- For batch-managed products, the child records are InventoryBatchItemReservation records. Each record adds its own quantity to the reservation quantity.

Because InventoryBatchItemReservation has a master-detail relationship to InventoryItemReservation, deleting an inventory item reservation also deletes its batch item reservations.
