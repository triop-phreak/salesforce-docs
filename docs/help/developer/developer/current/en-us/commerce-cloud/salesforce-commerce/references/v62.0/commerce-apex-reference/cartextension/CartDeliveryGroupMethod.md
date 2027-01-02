---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25ae8b32b44c2e2c54e014568ce394f6c68b16578d985fe926bcbb4251d9967a
title: CartExtension.CartDeliveryGroupMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethod.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87860c7d868af47f35b8dcb1c7e617c4414416e6390f76a021cf14e5e9b6eaed
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupMethod

This Apex object represents an in-memory CartDeliveryGroupMethod record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartDeliveryGroupMethod ](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethod.htm)

## Constructors

### `global CartDeliveryGroupMethod(String name, Decimal shippingFee, ID productId)`

Constructor for `CartDeliveryGroupMethod` object. All arguments are required.

#### Parameters

| Param         | Description                                              |
| ------------- | -------------------------------------------------------- |
| `name`        | Initial value for `CartDeliveryGroupMethod.Name`.        |
| `shippingFee` | Initial value for `CartDeliveryGroupMethod.ShippingFee`. |
| `productId`   | Initial value for `CartDeliveryGroupMethod.ProductId`.   |

---

## Methods

### `global String getName()`

Get `CartDeliveryGroupMethod.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `CartDeliveryGroupMethod.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getDeliveryMethodId()`

Get `CartDeliveryGroupMethod.DeliveryMethodId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Decimal getShippingFee()`

Get `CartDeliveryGroupMethod.ShippingFee`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setShippingFee(Decimal shippingFee)`

Set `CartDeliveryGroupMethod.ShippingFee`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getExternalProvider()`

Get `CartDeliveryGroupMethod.ExternalProvider`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setExternalProvider(String externalProvider)`

Get `CartDeliveryGroupMethod.Provider`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getCarrier()`

Get `CartDeliveryGroupMethod.Carrier`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCarrier(String carrier)`

Set `CartDeliveryGroupMethod.Carrier`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getClassOfService()`

Get `CartDeliveryGroupMethod.ClassOfService`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setClassOfService(String classOfService)`

Set `CartDeliveryGroupMethod.ClassOfService`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getProductId()`

Get `CartDeliveryGroupMethod.ProductId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setProductId(ID productId)`

Set `CartDeliveryGroupMethod.ProductId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getReferenceNumber()`

Get `CartDeliveryGroupMethod.ReferenceNumber`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setReferenceNumber(String referenceNumber)`

Set `CartDeliveryGroupMethod.ReferenceNumber`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean getIsActive()`

Get `CartDeliveryGroupMethod.IsActive`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void setIsActive(Boolean isActive)`

Set `CartDeliveryGroupMethod.IsActive`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getTransitTimeMin()`

Get `CartDeliveryGroupMethod.TransitTimeMin`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setTransitTimeMin(Integer transitTimeMin)`

Set `CartDeliveryGroupMethod.TransitTimeMin`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getTransitTimeMax()`

Get `CartDeliveryGroupMethod.TransitTimeMax`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setTransitTimeMax(Integer transitTimeMax)`

Set `CartDeliveryGroupMethod.TransitTimeMax`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global TimeUnitEnum getTransitTimeUnit()`

Get `CartDeliveryGroupMethod.TransitTimeUnit`.

#### Returns

| Type           | Description |
| -------------- | ----------- |
| `TimeUnitEnum` |             |

### `global void setTransitTimeUnit(TimeUnitEnum transitTimeUnit)`

Set `CartDeliveryGroupMethod.TransitTimeUnit`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer getProcessTime()`

Get `CartDeliveryGroupMethod.ProcessTime`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global void setProcessTime(Integer processTime)`

Set `CartDeliveryGroupMethod.ProcessTime`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global TimeUnitEnum getProcessTimeUnit()`

Get `CartDeliveryGroupMethod.ProcessTimeUnit`.

#### Returns

| Type           | Description |
| -------------- | ----------- |
| `TimeUnitEnum` |             |

### `global void setProcessTimeUnit(TimeUnitEnum processTimeUnit)`

Set `CartDeliveryGroupMethod.TransitTimeUnit`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAdjustmentAmount()`

Get `CartDeliveryGroupMethod.TotalAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getAdjustedShippingFee()`

Get `CartDeliveryGroupMethod.AdjustedShippingFee`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global CartDeliveryGroupMethodAdjList getCartDeliveryGroupMethodAdjustments()`

Get all the related [CartDeliveryGroupMethodAdj](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdj.md) objects.

#### Returns

| Type                             | Description                                                                         |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| `CartDeliveryGroupMethodAdjList` | [CartExtension.CartDeliveryGroupMethodAdjList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdjList.md) |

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
