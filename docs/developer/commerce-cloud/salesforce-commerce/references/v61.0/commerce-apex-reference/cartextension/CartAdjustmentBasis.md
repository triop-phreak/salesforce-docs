---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddd2409cacfccaa489d5f67be03dbd80a8f33ef45d18c0808675c976938c800a
title: CartExtension.CartAdjustmentBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartAdjustmentBasis.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c8bd7197ac6457742f422811414490ef9eca1db81a72fc61c0c3c25328ccbdf
products:
  - B2B Commerce
---
# CartExtension.CartAdjustmentBasis

This Apex object represents an in-memory `WebCartAdjustmentBasis` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.

## Constructors

### `global CartAdjustmentBasis()`

Constructor for `CartAdjustmentBasis` object.

---

## Methods

### `global String getAdjustmentBasisDetail()`

Get `WebCartAdjustmentBasis.AdjustmentBasisDetail`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setAdjustmentBasisDetail(String adjustmentBasisDetail)`

Set `WebCartAdjustmentBasis.AdjustmentBasisDetail`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getAdjustmentBasisReferenceId()`

Get `WebCartAdjustmentBasis.AdjustmentBasisReferenceId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setAdjustmentBasisReferenceId(ID adjustmentBasisReferenceId)`

Get `WebCartAdjustmentBasis.AdjustmentBasisReferenceId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getId()`

_Inherited_

Get `Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Datetime getCreatedDate()`

_Inherited_

Get `System Field CreatedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Datetime getLastModifiedDate()`

_Inherited_

Get `System Field LastModifiedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global ID getCreatedById()`

_Inherited_

Get `System Field CreatedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getLastModifiedById()`

_Inherited_

Get `System Field LastModifiedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Object getCustomField(String fieldName)`

_Inherited_

Get value of the given custom field (needs to be api name)

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Object` |             |

### `global void setCustomField(String fieldName, Object fieldValue)`

_Inherited_

Set the value of the given custom field (needs to be api name)

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `public Boolean equals(Object obj)`

_Inherited_

### `public Integer hashCode()`

_Inherited_

---
