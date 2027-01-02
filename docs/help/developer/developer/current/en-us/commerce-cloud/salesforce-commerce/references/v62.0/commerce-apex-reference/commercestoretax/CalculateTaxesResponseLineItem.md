---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3e98a17e2aa7b7a7b5e6f7eb8c871565cf2cfaa62438d28e4d33aed000f83d2
title: commercestoretax.CalculateTaxesResponseLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/CalculateTaxesResponseLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponseLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c40112d68c205cb0c24a66624ecf02cb6c0fa17487de7a9b76a18ed74f6700f
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesResponseLineItem

Response class for CalculateTaxesResponseLineItem API invocation.

## Constructors

### `global CalculateTaxesResponseLineItem()`

Constructor for `CalculateTaxesResponseLineItem` object. No-Arg Constructor.

---

## Methods

### `global getLineId()`

Get 'CalculateTaxesResponseLineItem.LineId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setLineId(String lineId)`

Set 'CalculateTaxesResponseLineItem.LineId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getProductId()`

Get 'CalculateTaxesResponseLineItem.ProductId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setProductId(String productId)`

Set 'CalculateTaxesResponseLineItem.ProductId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getNetUnitPrice()`

Get 'CalculateTaxesResponseLineItem.NetUnitPrice'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setNetUnitPrice(Decimal netUnitPrice)`

Set 'CalculateTaxesResponseLineItem.NetUnitPrice'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalLineTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalLineTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalLineTaxAmount(Decimal totalLineTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalLineTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalAdjustmentTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalAdjustmentTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalAdjustmentTaxAmount(Decimal totalAdjustmentTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalAdjustmentTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalTieredAdjustmentTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalTieredAdjustmentTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalTieredAdjustmentTaxAmount(Decimal totalTieredAdjustmentTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalTieredAdjustmentTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalPriceTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalPriceTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalPriceTaxAmount(Decimal totalPriceTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalPriceTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxInfoList()`

Returns the list of TaxInfo return [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md)

### `global removeTaxInfo(TaxInfo taxInfoToRemove)`

Removes one element from a list of TaxInfo

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addTaxInfo(TaxInfo taxInfoToAdd)`

Adds one element from a list of TaxInfo

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxAdjustments()`

Returns the list of TaxAdjustment return [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

### `global removeTaxAdjustment(TaxAdjustment taxAdjustmentToRemove)`

Removes one element from a list of TaxAdjustment

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addTaxAdjustment(TaxAdjustment taxAdjustmentToAdd)`

Adds one element from a list of TaxAdjustment

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Boolean |             |

### `global getErrorMessage()`

Get 'CalculateTaxesResponseLineItem.ErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getLocalizedErrorMessage()`

Get 'CalculateTaxesResponseLineItem.LocalizedErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getErrorCode()`

Get 'CalculateTaxesResponseLineItem.ErrorCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setError(String errorMessage, String localizedErrorMessage)`

Set 'CalculateTaxesResponseLineItem.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
