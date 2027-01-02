---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a0ada1dfb031b82ff0c8a53ae3bfb5ba294cb81a632f4bd9275495c6bb9354
title: commercestoretax.CalculateTaxesRequestLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequestLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09fffb25969b46035f47c9a7b748ead36663c41418af155bd730302b66625a0d
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesRequestLineItem

Apex class for CalculateTaxesRequestLineItem representation

## Constructors

### `global CalculateTaxesRequestLineItem()`

Constructor for `CalculateTaxesRequestLineItem` object. No-Arg Constructor.

---

## Methods

### `global getLineId()`

Get 'CalculateTaxesRequestLineItem.LineId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setLineId(String lineId)`

Set 'CalculateTaxesRequestLineItem.LineId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getProductId()`

Get 'CalculateTaxesRequestLineItem.ProductId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setProductId(String productId)`

Set 'CalculateTaxesRequestLineItem.ProductId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getQuantity()`

Get 'CalculateTaxesRequestLineItem.Quantity'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setQuantity(Decimal quantity)`

Set 'CalculateTaxesRequestLineItem.Quantity'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getUnitPrice()`

Get 'CalculateTaxesRequestLineItem.UnitPrice'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setUnitPrice(Decimal unitPrice)`

Set 'CalculateTaxesRequestLineItem.UnitPrice'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalPrice()`

Get 'CalculateTaxesRequestLineItem.TotalPrice'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalPrice(Decimal totalPrice)`

Set 'CalculateTaxesRequestLineItem.TotalPrice'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getAdjustments()`

Returns the list of LineAdjustment return [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md)

### `global removeLineAdjustment(LineAdjustment adjustmentToRemove)`

Removes one element from a list of LineAdjustment

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addLineAdjustment(LineAdjustment lineAdjustmentToAdd)`

Adds one element from a list of LineAdjustment

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
