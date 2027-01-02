---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c05637ca3d8090800c756003109c55a55d73c9828114fa59cbd0f78500000f0
title: CartExtension.OptionalCartDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/OptionalCartDeliveryGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalCartDeliveryGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b74f767363477eaa2a0dee66f2f2fcbd6b2dcb563f35dca40c653c66dbd041c6
products:
  - B2B Commerce
---
# CartExtension.OptionalCartDeliveryGroup

This object may provide information about a specific [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md).

## Methods

### `global static OptionalCartDeliveryGroup of(CartDeliveryGroup cartDeliveryGroup)`

Set specified CartDeliveryGroup

#### Returns

| Type                        | Description               |
| --------------------------- | ------------------------- |
| `OptionalCartDeliveryGroup` | OptionalCartDeliveryGroup |

### `global static OptionalCartDeliveryGroup empty()`

Set empty CartDeliveryGroup

#### Returns

| Type                        | Description               |
| --------------------------- | ------------------------- |
| `OptionalCartDeliveryGroup` | OptionalCartDeliveryGroup |

### `global CartDeliveryGroup get()`

Get CartDeliveryGroup

#### Returns

| Type                | Description       |
| ------------------- | ----------------- |
| `CartDeliveryGroup` | CartDeliveryGroup |

#### Throws

| Exception                     | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| `OptionalNotCheckedException` | If the `isPresent()` method was not called prior to calling this method |

### `global Boolean isPresent()`

Checks if CartDeliveryGroup exists (not null)

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

---
