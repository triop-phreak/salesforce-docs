---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0793caaf1e1a06b3031c7ede889d41fc9597ff5d79f1a53fde4c2a121a76140d
title: CartExtension.CartDeliveryGroupMethodAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodAdj.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5710701d8e0d2c36fad709eb13b60d7d54921da4fff6cca266f93790c2d4608c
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
