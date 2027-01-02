---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a37d086e088b451bb47433f377e0728526993d939bdc815b7a404a157e485f1d
title: CartExtension.CartItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartItemAttribute.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemAttribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2302f69e88b9d8f95c097f7b0b184862546013f13faedd0aaa5c36f19f9a0f21
products:
  - B2B Commerce
---
# CartExtension.CartItemAttribute

This Apex object represents an in-memory `CartItemAttribute` record, which stores an attribute of a cart item as a key-value pair. Get the attributes of a cart item with [CartExtension.CartItem.getCartItemAttributes()](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md#global-cartitemattributelist-getcartitemattributes).
<br />`CartItemAttribute` doesn't support custom fields.
<br />See [Object Reference: CartItemAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitemattribute.htm)

The getters for attribute data type, picklist display value, and unit of measure details read the related records loaded with the cart. Each returns `null` if the related record or field value is absent. Creating an attribute or setting a lookup ID alone doesn't load the related record.

## Constructors

### `global CartItemAttribute(Id attributeDefinitionId)`

Constructor for `CartItemAttribute` object.

#### Parameters

| Param                   | Description                                                            |
| ----------------------- | ---------------------------------------------------------------------- |
| `attributeDefinitionId` | Initial value for `CartItemAttribute.AttributeDefinitionId`. Required. |

---

## Methods

### `global Id getAttributeDefinitionId()`

Get `CartItemAttribute.AttributeDefinitionId`.

#### Returns

| Type | Description                     |
| ---- | ------------------------------- |
| `Id` | ID of the attribute definition. |

### `global void setAttributeDefinitionId(Id attributeDefinitionId)`

Set `CartItemAttribute.AttributeDefinitionId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getAttributeDataType()`

Get `AttributeDefinition.DataType` from the related attribute definition.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getName()`

Get `CartItemAttribute.AttributeName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String attributeName)`

Set `CartItemAttribute.AttributeName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getAttributeValue()`

Get `CartItemAttribute.AttributeValue`.

#### Returns

| Type     | Description                                        |
| -------- | -------------------------------------------------- |
| `String` | Value of the attribute, such as `Blue` or `Large`. |

### `global void setAttributeValue(String attributeValue)`

Set `CartItemAttribute.AttributeValue`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Id getAttributePicklistValue()`

Get `CartItemAttribute.AttributePicklistValueId`.

#### Returns

| Type | Description                         |
| ---- | ----------------------------------- |
| `Id` | ID of the attribute picklist value. |

### `global void setAttributePicklistValue(Id attributePicklistValueId)`

Set `CartItemAttribute.AttributePicklistValueId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getAttributePicklistDisplayValue()`

Get `AttributePicklistValue.DisplayValue` from the selected picklist value. The display value can differ from the stored attribute value.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global Boolean getIsPriceImpacting()`

Get `CartItemAttribute.IsPriceImpacting`.

#### Returns

| Type      | Description                                                              |
| --------- | ------------------------------------------------------------------------ |
| `Boolean` | `true` if the attribute affects the cart item price; otherwise, `false`. |

### `global Id getUnitOfMeasure()`

Get the ID of the unit of measure associated with this cart item attribute.

#### Returns

| Type | Description |
| ---- | ----------- |
| `Id` |             |

### `global void setUnitOfMeasure(Id unitOfMeasureId)`

Set the unit of measure associated with this cart item attribute.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global RoundingMethodEnum getUnitOfMeasureRoundingMethod()`

Get `UnitOfMeasure.RoundingMethod` from the related unit of measure.

#### Returns

| Type                 | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `RoundingMethodEnum` | [CartExtension.RoundingMethodEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/RoundingMethodEnum.md) |

### `global Integer getUnitOfMeasureScale()`

Get `UnitOfMeasure.Scale` from the related unit of measure.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global String getUnitOfMeasureUnitCode()`

Get `UnitOfMeasure.UnitCode` from the related unit of measure.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global Id getCartItemId()`

Get `CartItemAttribute.CartItemId`.

#### Returns

| Type | Description                                             |
| ---- | ------------------------------------------------------- |
| `Id` | ID of the cart item that this attribute is assigned to. |

### `global Id getId()`

Get `CartItemAttribute.Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `Id` |             |

### `global Datetime getCreatedDate()`

Get `CartItemAttribute.CreatedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Datetime getLastModifiedDate()`

Get `CartItemAttribute.LastModifiedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Id getCreatedById()`

Get `CartItemAttribute.CreatedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `Id` |             |

### `global Id getLastModifiedById()`

Get `CartItemAttribute.LastModifiedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `Id` |             |

### `public Boolean equals(Object obj)`

### `public Integer hashCode()`

---
