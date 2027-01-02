---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71366e00bdbed17c4c558950a766e28faaf2b934d6a900eb75df316a2057baed
title: virtual commerce_inventory.CommerceInventoryService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commerce_inventory/CommerceInventoryService.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CommerceInventoryService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9469e5c5adcec5ec7c1e2b65922f82de9289d01c0acbbb00dc93567cdc78bd89
products:
  - B2B Commerce
---
# virtual commerce_inventory.CommerceInventoryService

## Methods

### `global virtual UpsertReservationResponse upsertReservation(UpsertReservationRequest upsertReservationRequest, InventoryReservation currentReservation, String reservationChangeType)`

The Upsert Inventory Reservation is a wrapper for the inventory service which can create or update a reservation

#### Parameters

| Param                      | Description                                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `upsertReservationRequest` | The reservation request.                                                                                                               |
| `currentReservation`       | The current state of the inventory reservation.                                                                                        |
| `reservationChangeType`    | the type of change that will be made on the reservation. The Possibles values are ALL, HEADER, ITEMS (otherwise an error will be send) |

#### Returns

| Type                        | Description                                             |
| --------------------------- | ------------------------------------------------------- |
| `UpsertReservationResponse` | UpsertReservationResponse object representing response. |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

### `global virtual DeleteReservationResponse deleteReservation(String reservationId, InventoryReservation currentReservation)`

The deleteReservation is a wrapper for the inventory service to delete the inventory reservation

#### Parameters

| Param                   | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `reservationIdentifier` | The identifier for the reservation record.      |
| `currentReservation`    | The current state of the inventory reservation. |

#### Returns

| Type                        | Description                                                             |
| --------------------------- | ----------------------------------------------------------------------- |
| `DeleteReservationResponse` | DeleteReservationResponse object representing response of the deletion. |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

### `global virtual InventoryReservation getReservation(String reservationId)`

The get reservation is a wrapper to get the reservation information from the inventory provider

#### Parameters

| Param                   | Description                         |
| ----------------------- | ----------------------------------- |
| `reservationIdentifier` | The identifier for the reservation. |

#### Returns

| Type                   | Description                                               |
| ---------------------- | --------------------------------------------------------- |
| `InventoryReservation` | InventoryReservation object representing the reservation. |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

### `global virtual InventoryCheckAvailability checkInventory(InventoryCheckAvailability request)`

The check inventory is a wrapper to determine if a set of products and quantity are available

#### Parameters

| Param     | Description                 |
| --------- | --------------------------- |
| `request` | The inventory check request |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

### `global virtual InventoryLevelsResponse getInventoryLevel(InventoryLevelsRequest request)`

The check inventory is a wrapper to determine if a set of products and quantity are available

#### Parameters

| Param     | Description                 |
| --------- | --------------------------- |
| `request` | The inventory check request |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

---
