---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 092a3c19fe6568d2702a74876c279c5e2b2dc91c9d52e2456c0c518c1c7ab21b
title: CartExtension.ItemArrangementRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/ItemArrangementRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ItemArrangementRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f4cd5c7e4b0f6c366044985335842469ad0fbda1664c06f52b73c1635ed535a
products:
  - B2B Commerce
---
# CartExtension.ItemArrangementRequest

Request object that is passed into `[CartExtension.SplitShipmentService](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SplitShipmentService.md).arrangeItems()`.

## Methods

### `global Cart getCart()`

Returns the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object contained in the request.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `Cart` | Cart        |

### `global List<ItemArrange> getItemArrangeList()`

Returns the list of [CartExtension.ItemArrange](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ItemArrange.md) objects contained in the request.

#### Returns

| Type                | Description       |
| ------------------- | ----------------- |
| `List<ItemArrange>` | List<ItemArrange> |

---

## Classes

### Builder

Builds an instance of ItemArrangementRequest. This should only be used for Apex unit testing.

### Constructors

#### `global Builder()`

---

### Methods

#### `global Builder withCart(Cart cart)`

#### `global Builder withItemArrangeList(List&lt;ItemArrange&gt; itemArrangeList)`

#### `global ItemArrangementRequest build()`

---

---
