---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0327787f999ab3c62a8e84cfeb4371b5a297a51a0d6e344809f2cbf86e135213
title: commercestoretax.CalculateTaxesRequestLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequestLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d4c91844f1c1a58d803eafeccecac46f78e158df42645205036f879cb885a79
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

### `global String getLineId()`

Get 'CalculateTaxesRequestLineItem.LineId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setLineId(String lineId)`

Set 'CalculateTaxesRequestLineItem.LineId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxCode()`

Get 'CalculateTaxesRequestLineItem.TaxCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxCode(String taxCode)`

Set 'CalculateTaxesRequestLineItem.TaxCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getProductId()`

Get 'CalculateTaxesRequestLineItem.ProductId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setProductId(String productId)`

Set 'CalculateTaxesRequestLineItem.ProductId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getQuantity()`

Get 'CalculateTaxesRequestLineItem.Quantity'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setQuantity(Decimal quantity)`

Set 'CalculateTaxesRequestLineItem.Quantity'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitPrice()`

Get 'CalculateTaxesRequestLineItem.UnitPrice'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitPrice(Decimal unitPrice)`

Set 'CalculateTaxesRequestLineItem.UnitPrice'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalPrice()`

Get 'CalculateTaxesRequestLineItem.TotalPrice'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalPrice(Decimal totalPrice)`

Set 'CalculateTaxesRequestLineItem.TotalPrice'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Datetime getEffectiveDate()`

Get the Effective Date for the request

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global void setEffectiveDate(Datetime effectiveDate)`

Set 'CalculateTaxesRequest.EffectiveDate'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global LineAdjustmentCollection getAdjustments()`

Returns the list of LineAdjustment return [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md)

### `global void removeLineAdjustment(LineAdjustment adjustmentToRemove)`

Removes one element from a list of LineAdjustment

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addLineAdjustment(LineAdjustment lineAdjustmentToAdd)`

Adds one element from a list of LineAdjustment

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
