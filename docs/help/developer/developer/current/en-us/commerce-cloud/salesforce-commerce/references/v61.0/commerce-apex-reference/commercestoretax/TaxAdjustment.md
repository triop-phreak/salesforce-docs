---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44d63867600465c89c702542b5d27bbd913c496708909924e6a3977c715e79c7
title: commercestoretax.TaxAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/TaxAdjustment.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98124744b7c75581e374a1ebfd3f57178c1fd207ae23d36611dc404bf80662e3
products:
  - B2B Commerce
---
# commercestoretax.TaxAdjustment

Apex class for TaxAdjustment representation

## Constructors

### `global TaxAdjustment(commercestoretax adjustmentType)`

Constructor for `TaxAdjustment` object. All arguments are required.

#### Parameters

| Param            | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `adjustmentType` | Initial value for `TaxAdjustment.TaxAdjustmentType`. |

---

## Methods

### `global getId()`

Get 'TaxAdjustment.Id'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setId(String id)`

Set 'TaxAdjustment.Id'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxRatePercentage()`

Get 'TaxAdjustment.TaxRatePercentage'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTaxRatePercentage(Decimal taxRatePercentage)`

Set 'TaxAdjustment.TaxRatePercentage'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getType()`

Get 'TaxAdjustment.Type'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setType(TaxAdjustmentType adjustmentType)`

Set 'TaxAdjustment.Type'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getCountryIsoCode()`

Get 'TaxAdjustment.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setCountryIsoCode(String countryIsoCode)`

Set 'TaxAdjustment.CountryIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getStateIsoCode()`

Get 'TaxAdjustment.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setStateIsoCode(String stateIsoCode)`

Set 'TaxAdjustment.StateIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getAdjustmentTaxAmount()`

Get 'TaxAdjustment.AdjustmentTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setAdjustmentTaxAmount(Decimal adjustmentTaxAmount)`

Set 'TaxAdjustment.AdjustmentTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
