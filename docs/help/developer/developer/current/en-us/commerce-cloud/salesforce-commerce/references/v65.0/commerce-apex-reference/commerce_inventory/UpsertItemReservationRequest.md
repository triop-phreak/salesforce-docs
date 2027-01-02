---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27eb018e595575f6c54dbe080c8235848cd6bb61236d9514bd6d7d6bc0682419
title: commerce_inventory.UpsertItemReservationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commerce_inventory/UpsertItemReservationRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/UpsertItemReservationRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 445827800bf8c5abad744c97babb84d5d74ffd8eacc2b58554ace43550f25055
products:
  - B2B Commerce
---
# commerce_inventory.UpsertItemReservationRequest

## Constructors

### `global UpsertItemReservationRequest(Double quantity, ID reservedAtLocationId, ID itemReservationSourceId, ID productId, List<UpsertItemReservationRequest> associatedProducts)`

Constructor for UpsertItemReservationRequest.

#### Parameters

| Param                     | Description                   |
| ------------------------- | ----------------------------- |
| `quantity`                | - quantity.                   |
| `reservedAtLocationId`    | - reservation Id.             |
| `itemReservationSourceId` | - item reservation source Id. |
| `productId`               | - product Id.                 |
| `associatedProducts`      | - List of asscoiated products |

---

## Methods

### `global Double getQuantity()`

Gets quantity.

#### Returns

| Type     | Description  |
| -------- | ------------ |
| `Double` | the quantity |

### `global ID getReservedAtLocationId()`

Gets reserved at location id.

#### Returns

| Type | Description                 |
| ---- | --------------------------- |
| `ID` | the reserved at location id |

### `global ID getItemReservationSourceId()`

Gets item reservation source id.

#### Returns

| Type | Description                    |
| ---- | ------------------------------ |
| `ID` | the item reservation source id |

### `global ID getProductId()`

Gets product id.

#### Returns

| Type | Description    |
| ---- | -------------- |
| `ID` | the product id |

### `global List<UpsertItemReservationRequest> getAssociatedProducts()`

Gets associated products.

#### Returns

| Type                                 | Description                     |
| ------------------------------------ | ------------------------------- |
| `List<UpsertItemReservationRequest>` | the list of associated products |

---
