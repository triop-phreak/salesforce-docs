---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92b1b096178c0baf1450dd65602222df12538936a89b007c7e29c1cc5815b943
title: CartExtension.CartAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartAdjustmentGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d69e85e3c287ad0f0a0b89d8deb1a700abcefcc8a62369355adb250977c12b
products:
  - B2B Commerce
---
# CartExtension.CartAdjustmentGroup

This Apex object represents an in-memory `WebCartAdjustmentGroup` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: WebCartAdjustmentGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentgroup.htm)

## Constructors

### `global CartAdjustmentGroup(CartAdjustmentTargetTypeEnum cartAdjustmentTargetTypeEnum, PriceAdjustmentSourceEnum adjustmentSource, AdjustmentTypeEnum adjustmentType, Decimal adjustmentValue, ID priceAdjustmentCauseId)`

Constructor for `CartAdjustmentGroup` object. All arguments are required.

#### Parameters

| Param                          | Description                                                                   |
| ------------------------------ | ----------------------------------------------------------------------------- |
| `cartAdjustmentTargetTypeEnum` | Initial value for `CartAdjustmentGroup.AdjustmentTargetType`.                 |
| `adjustmentSource`             | Initial value for `CartAdjustmentGroup.AdjustmentSource`.                     |
| `adjustmentType`               | Initial value for `CartAdjustmentGroup.AdjustmentType`.                       |
| `adjustmentValue`              | Initial value for `CartAdjustmentGroup.AdjustmentValue`.                      |
| `priceAdjustmentCauseId`       | Initial value for `CartAdjustmentGroup.PriceAdjustmentCauseId` (type Coupon). |

---

## Methods

### `global Integer getPriority()`

Get `WebCartAdjustmentGroup.Priority`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setPriority(Integer priority)`

Set `WebCartAdjustmentGroup.Priority`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDescription()`

Get `WebCartAdjustmentGroup.Description`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDescription(String description)`

Set `WebCartAdjustmentGroup.Description`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAdjustmentValue()`

Get `WebCartAdjustmentGroup.AdjustmentValue`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentValue(Decimal adjustmentValue)`

Set `WebCartAdjustmentGroup.AdjustmentValue`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAmount()`

Get `WebCartAdjustmentGroup.TotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalAmount(Decimal totalAmount)`

Set `WebCartAdjustmentGroup.TotalAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global AdjustmentTypeEnum getAdjustmentType()`

Get `WebCartAdjustmentGroup.AdjustmentType`.

#### Returns

| Type                 | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `AdjustmentTypeEnum` | [CartExtension.AdjustmentTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AdjustmentTypeEnum.md) |

### `global ID getPriceAdjustmentCauseId()`

Get `WebCartAdjustmentGroup.PriceAdjustmentCauseId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPriceAdjustmentCauseId(ID priceAdjustmentCauseId)`

Set `WebCartAdjustmentGroup.PriceAdjustmentCauseId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getAdjustmentBasisReferenceId()`

Get `WebCartAdjustmentGroup.AdjustmentBasisReferenceId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setAdjustmentBasisReferenceId(ID adjustmentBasisReferenceId)`

Set `WebCartAdjustmentGroup.AdjustmentBasisReferenceId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global PriceAdjustmentSourceEnum getAdjustmentSource()`

Get `WebCartAdjustmentGroup.AdjustmentSource`.

#### Returns

| Type                        | Description                                                               |
| --------------------------- | ------------------------------------------------------------------------- |
| `PriceAdjustmentSourceEnum` | [CartExtension.PriceAdjustmentSourceEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PriceAdjustmentSourceEnum.md) |

### `global CartAdjustmentTargetTypeEnum getAdjustmentTargetType()`

Get `WebCartAdjustmentGroup.AdjustmentTargetType`.

#### Returns

| Type                           | Description                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------- |
| `CartAdjustmentTargetTypeEnum` | [CartExtension.CartAdjustmentTargetTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentTargetTypeEnum.md) |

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
