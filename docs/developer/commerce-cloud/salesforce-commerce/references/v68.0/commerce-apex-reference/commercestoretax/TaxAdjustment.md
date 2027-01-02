---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de2e7593298eb36f1301491c22557ff4f448717aedf5247e7ded5a5a65e1758
title: commercestoretax.TaxAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commercestoretax/TaxAdjustment.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc4a02b226f49dc3b30b27033275819fa13c09a150f38247dced0f8fd7fd1e06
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

### `global String getId()`

Get 'TaxAdjustment.Id'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setId(String id)`

Set 'TaxAdjustment.Id'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTaxRatePercentage()`

Get 'TaxAdjustment.TaxRatePercentage'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTaxRatePercentage(Decimal taxRatePercentage)`

Set 'TaxAdjustment.TaxRatePercentage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getType()`

Get 'TaxAdjustment.Type'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setType(TaxAdjustmentType adjustmentType)`

Set 'TaxAdjustment.Type'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getCountryIsoCode()`

Get 'TaxAdjustment.CountryIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCountryIsoCode(String countryIsoCode)`

Set 'TaxAdjustment.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getStateIsoCode()`

Get 'TaxAdjustment.StateIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setStateIsoCode(String stateIsoCode)`

Set 'TaxAdjustment.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAdjustmentTaxAmount()`

Get 'TaxAdjustment.AdjustmentTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentTaxAmount(Decimal adjustmentTaxAmount)`

Set 'TaxAdjustment.AdjustmentTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
