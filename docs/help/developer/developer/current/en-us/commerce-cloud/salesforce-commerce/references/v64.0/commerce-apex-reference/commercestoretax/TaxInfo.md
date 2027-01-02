---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac58b42d3beb69438f64b24b6431df477e16f9126d2683f982b788954c13bfb4
title: commercestoretax.TaxInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/TaxInfo.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ea995b3481f8dee6ca2383d88b6a8134717390c13712a22334d256ed7c3f4b
products:
  - B2B Commerce
---
# commercestoretax.TaxInfo

Apex class for TaxInfo representation

## Constructors

### `global TaxInfo(String countryIsoCode, String stateIsoCode, Integer priority, Decimal taxRatePercentage, String taxTreatmentName, String taxTreatmentDescription, Decimal taxLineAmount)`

Constructor for `TaxInfo` object. All arguments are required.

#### Parameters

| Param                     | Description                                          |
| ------------------------- | ---------------------------------------------------- |
| `countryIsoCode`          | Initial value for `TaxInfo.countryIsoCode`.          |
| `stateIsoCode`            | Initial value for `TaxInfo.stateIsoCode`.            |
| `priority`                | Initial value for `TaxInfo.priority`.                |
| `taxRatePercentage`       | Initial value for `TaxInfo.taxRatePercentage`.       |
| `taxTreatmentName`        | Initial value for `TaxInfo.taxTreatmentName`.        |
| `taxTreatmentDescription` | Initial value for `TaxInfo.taxTreatmentDescription`. |
| `taxLineAmount`           | Initial value for `TaxInfo.taxLineAmount`.           |

---

## Methods

### `global Decimal getTaxLineAmount()`

Get 'TaxInfo.TaxLineAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTaxLineAmount(Decimal taxLineAmount)`

Set 'TaxInfo.TaxLineAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getCountryIsoCode()`

Get 'TaxInfo.CountryIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCountryIsoCode(String countryIsoCode)`

Set 'TaxInfo.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getStateIsoCode()`

Get 'TaxInfo.StateIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setStateIsoCode(String stateIsoCode)`

Set 'TaxInfo.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getPriority()`

Get 'TaxInfo.Priority'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setPriority(Integer priority)`

Set 'TaxInfo.Priority'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxTreatmentName()`

Get 'TaxInfo.TaxTreatmentName'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxTreatmentName(String taxTreatmentName)`

Set 'TaxInfo.TaxTreatmentName'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxTreatmentDescription()`

Get 'TaxInfo.TaxTreatmentDescription'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxTreatmentDescription(String taxTreatmentName)`

Set 'TaxInfo.TaxTreatmentDescription'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Double getTaxRatePercentage()`

Get 'TaxInfo.TaxRatePercentage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Double` |             |

### `global void setTaxRatePercentage(Double taxRatePercentage)`

Set 'TaxInfo.TaxRatePercentage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

---
