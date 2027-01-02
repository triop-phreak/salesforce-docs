---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7295e9a792d088033c88422fcd247401ab5e315d7092a72c505762a8527a4e93
title: CartExtension.OptionalCartDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/OptionalCartDeliveryGroup.md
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
