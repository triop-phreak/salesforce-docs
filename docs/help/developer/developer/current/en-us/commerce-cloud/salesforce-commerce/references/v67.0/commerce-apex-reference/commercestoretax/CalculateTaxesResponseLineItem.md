---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a28e046a8bc8b771323a36b8cfde149277cdd71e10e7fc669c25cb29cb7043e
title: commercestoretax.CalculateTaxesResponseLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestoretax/CalculateTaxesResponseLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponseLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c096ff00ad3b630da32fd93f481117898b92e378852585ed07339f31b81996f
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

### `global String getLineId()`

Get 'CalculateTaxesResponseLineItem.LineId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setLineId(String lineId)`

Set 'CalculateTaxesResponseLineItem.LineId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getProductId()`

Get 'CalculateTaxesResponseLineItem.ProductId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setProductId(String productId)`

Set 'CalculateTaxesResponseLineItem.ProductId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getNetUnitPrice()`

Get 'CalculateTaxesResponseLineItem.NetUnitPrice'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setNetUnitPrice(Decimal netUnitPrice)`

Set 'CalculateTaxesResponseLineItem.NetUnitPrice'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalLineTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalLineTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalLineTaxAmount(Decimal totalLineTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalLineTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAdjustmentTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalAdjustmentTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalAdjustmentTaxAmount(Decimal totalAdjustmentTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalAdjustmentTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalTieredAdjustmentTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalTieredAdjustmentTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalTieredAdjustmentTaxAmount(Decimal totalTieredAdjustmentTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalTieredAdjustmentTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalPriceTaxAmount()`

Get 'CalculateTaxesResponseLineItem.TotalPriceTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalPriceTaxAmount(Decimal totalPriceTaxAmount)`

Set 'CalculateTaxesResponseLineItem.TotalPriceTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getCommitId()`

Returns commitId if the taxes were committed when calculated

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCommitId(String commitId)`

Set 'CalculateTaxesRequestLineItem.CommitId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Datetime getTransactionDate()`

Get the Transaction Date for the request

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global void setTransactionDate(Datetime transactionDate)`

Set 'CalculateTaxesRequestLineItem.TransactionDate'.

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

Set 'CalculateTaxesRequestLineItem.EffectiveDate'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global TaxInfoCollection getTaxInfoList()`

Returns the list of TaxInfo return [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md)

### `global void removeTaxInfo(TaxInfo taxInfoToRemove)`

Removes one element from a list of TaxInfo

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addTaxInfo(TaxInfo taxInfoToAdd)`

Adds one element from a list of TaxInfo

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global TaxAdjustmentCollection getTaxAdjustments()`

Returns the list of TaxAdjustment return [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

### `global void removeTaxAdjustment(TaxAdjustment taxAdjustmentToRemove)`

Removes one element from a list of TaxAdjustment

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addTaxAdjustment(TaxAdjustment taxAdjustmentToAdd)`

Adds one element from a list of TaxAdjustment

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global String getErrorMessage()`

Get 'CalculateTaxesResponseLineItem.ErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getLocalizedErrorMessage()`

Get 'CalculateTaxesResponseLineItem.LocalizedErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getErrorCode()`

Get 'CalculateTaxesResponseLineItem.ErrorCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setError(String errorMessage, String localizedErrorMessage)`

Set 'CalculateTaxesResponseLineItem.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
