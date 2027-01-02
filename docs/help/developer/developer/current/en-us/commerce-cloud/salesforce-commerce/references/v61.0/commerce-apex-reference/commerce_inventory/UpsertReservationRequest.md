---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f136cca9e2170243b5cce403ded838f1c0f4631ed96f3241b82477286af6a2a4
title: commerce_inventory.UpsertReservationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commerce_inventory/UpsertReservationRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/UpsertReservationRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc119edc65adcbdfb64619897b79cff2f7c98b555ec728699b91d36159f73707
products:
  - B2B Commerce
---
# commerce_inventory.UpsertReservationRequest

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
