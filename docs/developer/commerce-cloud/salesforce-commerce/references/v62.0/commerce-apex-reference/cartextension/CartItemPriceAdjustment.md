---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d8805902bb5a039f9dd03d09cf77dad2916dcf11e241b926b337efaf7d1d639
title: CartExtension.CartItemPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartItemPriceAdjustment.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca72732c19a5904c64d5507aa830611f0aedeac1620aaa061508ad43d1311d6e
products:
  - B2B Commerce
---
# CartExtension.CartItemPriceAdjustment

This Apex object represents an in-memory `CartItemPriceAdjustment` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartItemPriceAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitempriceadjustment.htm)

## Constructors

### `global CartItemPriceAdjustment(CartAdjustmentTargetTypeEnum cartAdjustmentTargetTypeEnum, Decimal totalAmount, PriceAdjustmentSourceEnum adjustmentSource, AdjustmentTypeEnum adjustmentType, Decimal adjustmentValue, ID priceAdjustmentCauseId)`

Constructor for `CartItemPriceAdjustment` object. All arguments are required.

#### Parameters

| Param                          | Description                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| `cartAdjustmentTargetTypeEnum` | Initial value for `CartItemPriceAdjustment.AdjustmentTargetType`.                    |
| `totalAmount`                  | Initial value for `CartItemPriceAdjustment.TotalAmount`.                             |
| `adjustmentSource`             | Initial value for `CartItemPriceAdjustment.AdjustmentSource`.                        |
| `adjustmentType`               | Initial value for `CartItemPriceAdjustment.AdjustmentType`.                          |
| `adjustmentValue`              | Initial value for `CartItemPriceAdjustment.AdjustmentValue`.                         |
| `priceAdjustmentCauseId`       | Initial value for `CartItemPriceAdjustment.PriceAdjustmentCauseId` (type Promotion). |

---

## Methods

### `global String getName()`

Get `CartItemPriceAdjustment.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global Integer getPriority()`

Get `CartItemPriceAdjustment.Priority`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setPriority(Integer priority)`

Set `CartItemPriceAdjustment.Priority`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDescription()`

Get `CartItemPriceAdjustment.Description`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDescription(String description)`

Set `CartItemPriceAdjustment.Description`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAdjustmentValue()`

Get `CartItemPriceAdjustment.AdjustmentValue`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentValue(Decimal adjustmentValue)`

Set `CartItemPriceAdjustment.AdjustmentValue`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAmount()`

Get `CartItemPriceAdjustment.TotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalAmount(Decimal totalAmount)`

Set `CartItemPriceAdjustment.TotalAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global AdjustmentTypeEnum getAdjustmentType()`

Get `CartItemPriceAdjustment.AdjustmentType`.

#### Returns

| Type                 | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `AdjustmentTypeEnum` | [CartExtension.AdjustmentTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AdjustmentTypeEnum.md) |

### `global CartAdjustmentTargetTypeEnum getAdjustmentTargetType()`

Get `CartItemPriceAdjustment.AdjustmentTargetType`.

#### Returns

| Type                           | Description                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------- |
| `CartAdjustmentTargetTypeEnum` | [CartExtension.CartAdjustmentTargetTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentTargetTypeEnum.md) |

### `global AdjustmentAmountScopeEnum getAdjustmentAmountScope()`

Get `CartItemPriceAdjustment.AdjustmentAmountScope`.

#### Returns

| Type                        | Description                                                               |
| --------------------------- | ------------------------------------------------------------------------- |
| `AdjustmentAmountScopeEnum` | [CartExtension.AdjustmentAmountScopeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AdjustmentAmountScopeEnum.md) |

### `global void setAdjustmentAmountScope(AdjustmentAmountScopeEnum adjustmentAmountScope)`

Set `CartItemPriceAdjustment.AdjustmentAmountScope`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CartAdjustmentGroup getCartAdjustmentGroup()`

Get the [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md) object whose ID was saved in `CartItemPriceAdjustment.WebCartAdjustmentGroupId`.

#### Returns

| Type                  | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `CartAdjustmentGroup` | [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md) |

### `global void setCartAdjustmentGroup(CartAdjustmentGroup cartAdjustmentGroup)`

Set the related [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md) object whose ID is stored in `CartItemPriceAdjustment.WebCartAdjustmentGroupId` on save.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPriceAdjustmentCauseId()`

Get `CartItemPriceAdjustment.PriceAdjustmentCauseId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPriceAdjustmentCauseId(ID priceAdjustmentCauseId)`

Set `CartItemPriceAdjustment.PriceAdjustmentCauseId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getAdjustmentBasisReferenceId()`

Get `CartItemPriceAdjustment.AdjustmentBasisReferenceId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setAdjustmentBasisReferenceId(ID adjustmentBasisId)`

Set `CartItemPriceAdjustment.AdjustmentBasisReferenceId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CartTaxList getCartTaxes()`

Get all [CartExtension.CartTax](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.md) objects associated with the current `CartItemPriceAdjustment`. Specifically, fetch `CartTax` instances where the `CartTax.CartItemPriceAdjustmentId` matches the ID of the current `CartItemPriceAdjustment`.

#### Returns

| Type          | Description                                   |
| ------------- | --------------------------------------------- |
| `CartTaxList` | [CartExtension.CartTaxList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTaxList.md) |

### `global PriceAdjustmentSourceEnum getAdjustmentSource()`

Get `CartItemPriceAdjustment.AdjustmentSource`.

#### Returns

| Type                        | Description                                                               |
| --------------------------- | ------------------------------------------------------------------------- |
| `PriceAdjustmentSourceEnum` | [CartExtension.PriceAdjustmentSourceEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PriceAdjustmentSourceEnum.md) |

### `global Decimal getTotalTax()`

Get `CartItemPriceAdjustment.TotalTax`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalGrossAmount()`

Get `CartItemPriceAdjustment.TotalGrossAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalNetAmount()`

Get `CartItemPriceAdjustment.TotalNetAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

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
