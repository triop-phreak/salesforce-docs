---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac3e587df65d57b3d4f5d877cb355e39100f759a06b18306efb3a5b6faf86f6
title: commercestoretax.StoreTaxesInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commercestoretax/StoreTaxesInfo.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51322bc60e1261552fcac059e4962a8c6011411f0bbcc45c57cf63cd74c771d6
products:
  - B2B Commerce
---
# commercestoretax.StoreTaxesInfo

Apex class representation for Store taxes information.

## Constructors

### `global StoreTaxesInfo(String countryIsoCode, String stateIsoCode, Integer priority, Decimal taxRatePercentage, String taxTreatmentName, String taxTreatmentDescription)`

Constructor for `StoreTaxesInfo` object. All arguments are required.

#### Parameters

| Param                     | Description                                                 |
| ------------------------- | ----------------------------------------------------------- |
| `countryIsoCode`          | Initial value for `StoreTaxesInfo.countryIsoCode`.          |
| `stateIsoCode`            | Initial value for `StoreTaxesInfo.stateIsoCode`.            |
| `priority`                | Initial value for `StoreTaxesInfo.priority`.                |
| `taxRatePercentage`       | Initial value for `StoreTaxesInfo.taxRatePercentage`.       |
| `taxTreatmentName`        | Initial value for `StoreTaxesInfo.taxTreatmentName`.        |
| `taxTreatmentDescription` | Initial value for `StoreTaxesInfo.taxTreatmentDescription`. |

---

## Methods

### `global String getCountryIsoCode()`

Get 'StoreTaxesInfo.CountryIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCountryIsoCode(String countryIsoCode)`

Set 'StoreTaxesInfo.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getStateIsoCode()`

Get 'StoreTaxesInfo.StateIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setStateIsoCode(String stateIsoCode)`

Set 'StoreTaxesInfo.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getPriority()`

Get 'StoreTaxesInfo.Priority'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setPriority(Integer priority)`

Set 'StoreTaxesInfo.Priority'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxTreatmentName()`

Get 'StoreTaxesInfo.TaxTreatmentName'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxTreatmentName(String taxTreatmentName)`

Set 'StoreTaxesInfo.TaxTreatmentName'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxTreatmentDescription()`

Get 'StoreTaxesInfo.TaxTreatmentDescription'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxTreatmentDescription(String taxTreatmentName)`

Set 'StoreTaxesInfo.TaxTreatmentDescription'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Double getTaxRatePercentage()`

Get 'StoreTaxesInfo.TaxRatePercentage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Double` |             |

### `global void setTaxRatePercentage(Double taxRatePercentage)`

Set 'StoreTaxesInfo.TaxRatePercentage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
