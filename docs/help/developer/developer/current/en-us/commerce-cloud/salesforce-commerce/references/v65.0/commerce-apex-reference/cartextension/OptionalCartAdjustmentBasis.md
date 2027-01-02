---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f50940ef46997af0d8a9cf06d59fd598f72452dd174f1a8ac9b90240de346798
title: CartExtension.OptionalCartAdjustmentBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/OptionalCartAdjustmentBasis.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalCartAdjustmentBasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54b35250e26f00b283f9dfc6c8f55c70d6c28361d893773eb16e15933426cb62
products:
  - B2B Commerce
---
# CartExtension.OptionalCartAdjustmentBasis

This object may provide information about a specific [CartExtension.CartAdjustmentBasis](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.md).

## Methods

### `global static OptionalCartAdjustmentBasis of(CartAdjustmentBasis cartAdjustmentBasis)`

Set specified CartAdjustmentBasis

#### Returns

| Type                          | Description                 |
| ----------------------------- | --------------------------- |
| `OptionalCartAdjustmentBasis` | OptionalCartAdjustmentBasis |

### `global static OptionalCartAdjustmentBasis empty()`

Set empty CartAdjustmentBasis

#### Returns

| Type                          | Description                 |
| ----------------------------- | --------------------------- |
| `OptionalCartAdjustmentBasis` | OptionalCartAdjustmentBasis |

### `global CartAdjustmentBasis get()`

Get CartAdjustmentBasis

#### Returns

| Type                  | Description         |
| --------------------- | ------------------- |
| `CartAdjustmentBasis` | CartAdjustmentBasis |

#### Throws

| Exception                     | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| `OptionalNotCheckedException` | If the `isPresent()` method was not called prior to calling this method |

### `global Boolean isPresent()`

Checks if CartAdjustmentBasis exists (not null)

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

---
