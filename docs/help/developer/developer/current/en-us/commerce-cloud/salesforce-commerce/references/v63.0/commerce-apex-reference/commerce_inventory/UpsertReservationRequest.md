---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6801a46386f24679a1b91bb21705115aab9f2fee788c619739bf34ced892e76b
title: commerce_inventory.UpsertReservationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/commerce_inventory/UpsertReservationRequest.md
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
