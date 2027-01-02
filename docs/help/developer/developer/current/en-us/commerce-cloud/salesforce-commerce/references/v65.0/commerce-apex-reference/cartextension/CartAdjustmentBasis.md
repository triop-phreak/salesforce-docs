---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d722f1c12a055a918e36579038901f9c4a1a750019957591c4425ec23a70b0bb
title: CartExtension.CartAdjustmentBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/CartAdjustmentBasis.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f978da8a89a2af903812b3e219b8ccefcd46fc92a61d6bdee08b0b99508d8194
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

Get `Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Datetime getCreatedDate()`

Get `System Field CreatedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Datetime getLastModifiedDate()`

Get `System Field LastModifiedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global ID getCreatedById()`

Get `System Field CreatedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getLastModifiedById()`

Get `System Field LastModifiedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Object getCustomField(String fieldName)`

Get value of the given custom field (needs to be api name)

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Object` |             |

### `global void setCustomField(String fieldName, Object fieldValue)`

Set the value of the given custom field (needs to be api name)

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `public Boolean equals(Object obj)`

### `public Integer hashCode()`

---
