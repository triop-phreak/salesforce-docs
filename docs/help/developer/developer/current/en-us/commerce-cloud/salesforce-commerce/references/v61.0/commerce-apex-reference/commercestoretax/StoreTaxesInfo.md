---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 955b58a7b89e8c8ddd76bc399e476ec1f1ebc8d2f7bce2921cad1bb5eb375387
title: commercestoretax.StoreTaxesInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/StoreTaxesInfo.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7bd7590ffea55d9a2196232ae6a786e4133fcce0dc72244aef81868d956966d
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

### `global getCountryIsoCode()`

Get 'StoreTaxesInfo.CountryIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setCountryIsoCode(String countryIsoCode)`

Set 'StoreTaxesInfo.CountryIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getStateIsoCode()`

Get 'StoreTaxesInfo.StateIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setStateIsoCode(String stateIsoCode)`

Set 'StoreTaxesInfo.StateIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getPriority()`

Get 'StoreTaxesInfo.Priority'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Integer |             |

### `global setPriority(Integer priority)`

Set 'StoreTaxesInfo.Priority'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxTreatmentName()`

Get 'StoreTaxesInfo.TaxTreatmentName'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxTreatmentName(String taxTreatmentName)`

Set 'StoreTaxesInfo.TaxTreatmentName'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxTreatmentDescription()`

Get 'StoreTaxesInfo.TaxTreatmentDescription'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxTreatmentDescription(String taxTreatmentName)`

Set 'StoreTaxesInfo.TaxTreatmentDescription'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxRatePercentage()`

Get 'StoreTaxesInfo.TaxRatePercentage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| Double |             |

### `global setTaxRatePercentage(Double taxRatePercentage)`

Set 'StoreTaxesInfo.TaxRatePercentage'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
