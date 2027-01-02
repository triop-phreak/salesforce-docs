---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde665e9b235ad324fd0136a2e9917a5d064db4f1e8cd89059ebb0b068fb0b1b
title: CartExtension.CartDeliveryGroupMethodAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodAdj.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4299c38da4156784285c1e197e2e93be8a8a3f57e2d65ede6b0be570ceb4f47
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupMethodAdj

This Apex object represents an in-memory CartDeliveryGroupMethodAdj record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartDeliveryGroupMethodAdj ](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_CartDeliveryGroupMethodAdjustment.htm)

## Constructors

### `global CartDeliveryGroupMethodAdj(Decimal adjustmentValue, Decimal adjustmentAmount, String priceAdjustmentCauseId)`

Constructor for `CartDeliveryGroupMethodAdj` object. All arguments are required.

#### Parameters

| Param                    | Description                                                            |
| ------------------------ | ---------------------------------------------------------------------- |
| `adjustmentValue`        | Initial value for `CartDeliveryGroupMethodAdj.AdjustmentValue`.        |
| `adjustmentAmount`       | Initial value for `CartDeliveryGroupMethodAdj.AdjustmentAmount`.       |
| `priceAdjustmentCauseId` | Initial value for `CartDeliveryGroupMethodAdj.PriceAdjustmentCauseId`. |

---

## Methods

### `global String getName()`

Get `CartDeliveryGroupMethodAdj.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `CartDeliveryGroupMethodAdj.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAdjustmentValue()`

Get `CartDeliveryGroupMethodAdj.AdjustmentValue`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentValue(Decimal adjustmentValue)`

Set `CartDeliveryGroupMethodAdj.AdjustmentValue`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAdjustmentAmount()`

Get `CartDeliveryGroupMethodAdj.AdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentAmount(Decimal adjustmentAmount)`

Set `CartDeliveryGroupMethodAdj.AdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPriceAdjustmentCauseId()`

Get `CartDeliveryGroupMethodAdj.PriceAdjustmentCauseId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPriceAdjustmentCauseId(ID priceAdjustmentCauseId)`

Set `CartDeliveryGroupMethodAdj.PriceAdjustmentCauseId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global AdjustmentTypeEnum getAdjustmentType()`

Get `CartDeliveryGroupMethodAdj.AdjustmentType`.

#### Returns

| Type                 | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `AdjustmentTypeEnum` | [CartExtension.AdjustmentTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AdjustmentTypeEnum.md) |

### `global void setAdjustmentType(AdjustmentTypeEnum adjustmentType)`

Set `CartDeliveryGroupMethodAdj.AdjustmentType`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getPriority()`

Get `CartDeliveryGroupMethodAdj.Priority`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setPriority(Integer priority)`

Set `CartDeliveryGroupMethodAdj.Priority`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getAdjustmentBasisReferenceId()`

Get `CartDeliveryGroupMethodAdj.AdjustmentBasisReferenceId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setAdjustmentBasisReferenceId(ID adjustmentBasisReferenceId)`

Set `CartDeliveryGroupMethodAdj.AdjustmentBasisReferenceId`.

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
