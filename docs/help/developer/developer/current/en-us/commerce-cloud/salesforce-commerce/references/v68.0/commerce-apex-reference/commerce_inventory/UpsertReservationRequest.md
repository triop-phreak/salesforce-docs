---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a9bf00719db4370264046691522e35e89f8cd4c7b776b21fc7415b16c5d3ace
title: commerce_inventory.UpsertReservationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commerce_inventory/UpsertReservationRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/UpsertReservationRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74bf8ee4d5eabcba1e1b3c9424bc575ac6ade3c206661200cf86748bd6588f32
products:
  - B2B Commerce
---
# commerce_inventory.UpsertReservationRequest

## Constructors

### `global UpsertReservationRequest(Integer reservationInSeconds, String reservationIdentifier, ID reservationSourceId, List<UpsertItemReservationRequest> upsertItemReservationRequests)`

Constructor for UpsertReservationRequest.

#### Parameters

| Param  | Description                                                            |
| ------ | ---------------------------------------------------------------------- |
| `List` | <UpsertItemReservationRequest> - list of UpsertItemReservationRequest. |

---

## Methods

### `global Integer getReservationInSeconds()`

Gets reservation in seconds.

#### Returns

| Type      | Description                |
| --------- | -------------------------- |
| `Integer` | the reservation in seconds |

### `global String getReservationIdentifier()`

Gets reservation identifier.

#### Returns

| Type     | Description                |
| -------- | -------------------------- |
| `String` | the reservation identifier |

### `global ID getReservationSourceId()`

Gets reservation source id.

#### Returns

| Type | Description               |
| ---- | ------------------------- |
| `ID` | the reservation source id |

### `global List<UpsertItemReservationRequest> getItems()`

Gets items.

#### Returns

| Type                                 | Description |
| ------------------------------------ | ----------- |
| `List<UpsertItemReservationRequest>` | the items   |

---
