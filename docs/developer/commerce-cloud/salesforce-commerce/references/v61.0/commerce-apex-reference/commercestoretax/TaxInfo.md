---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80c6c53a45cc28d1cbc374c4a48a487f02a5c56e7b181501896a2305091c6f9c
title: commercestoretax.TaxInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/TaxInfo.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dc34bc9284138cddc451f3e19941c5ff3f6899430c2332946600f2d07db38bb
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

### `global getTaxLineAmount()`

Get 'TaxInfo.TaxLineAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTaxLineAmount(Decimal taxLineAmount)`

Set 'TaxInfo.TaxLineAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getCountryIsoCode()`

Get 'TaxInfo.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setCountryIsoCode(String countryIsoCode)`

Set 'TaxInfo.CountryIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getStateIsoCode()`

Get 'TaxInfo.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setStateIsoCode(String stateIsoCode)`

Set 'TaxInfo.StateIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getPriority()`

Get 'TaxInfo.Priority'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Integer |             |

### `global setPriority(Integer priority)`

Set 'TaxInfo.Priority'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxTreatmentName()`

Get 'TaxInfo.TaxTreatmentName'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxTreatmentName(String taxTreatmentName)`

Set 'TaxInfo.TaxTreatmentName'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxTreatmentDescription()`

Get 'TaxInfo.TaxTreatmentDescription'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxTreatmentDescription(String taxTreatmentName)`

Set 'TaxInfo.TaxTreatmentDescription'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxRatePercentage()`

Get 'TaxInfo.TaxRatePercentage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| Double |             |

### `global setTaxRatePercentage(Double taxRatePercentage)`

Set 'TaxInfo.TaxRatePercentage'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

---
