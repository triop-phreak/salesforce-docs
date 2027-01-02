---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47e461c806f1db1ee525a20f28212b7cac0cac59d90cc07353d7311af95b6809
title: CartExtension.CartDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartDeliveryGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe24b8657386dc066b66e9a0cebc28b9e3cf5dc50ee9ebe3ee4fe0b8eb3ccd08
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroup

This Apex object represents an in-memory `CartDeliveryGroup` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartDeliveryGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroup.htm)

## Constructors

### `global CartDeliveryGroup()`

Constructor for `CartDeliveryGroup` object.

---

## Methods

### `global ID getDeliveryMethodId()`

Get `CartDeliveryGroup.DeliveryMethodId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setDeliveryMethodId(ID deliveryMethodId)`

Set `CartDeliveryGroup.DeliveryMethodId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getName()`

Get `CartDeliveryGroup.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `CartDeliveryGroup.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setSelectedCartDeliveryGroupMethod(CartDeliveryGroupMethod cartDeliveryGroupMethod)`

Set `CartDeliveryGroup.CartDeliveryGroupMethod`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CartDeliveryGroupMethod getSelectedCartDeliveryGroupMethod()`

Get `CartDeliveryGroup.CartDeliveryGroupMethod`.

#### Returns

| Type                      | Description |
| ------------------------- | ----------- |
| `CartDeliveryGroupMethod` |             |

### `global Datetime getDesiredDeliveryDate()`

Get `CartDeliveryGroup.DesiredDeliveryDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global void setDesiredDeliveryDate(Datetime desiredDeliveryDate)`

Set `CartDeliveryGroup.DesiredDeliveryDate`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getShippingInstructions()`

Get `CartDeliveryGroup.ShippingInstructions`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setShippingInstructions(String shippingInstructions)`

Set `CartDeliveryGroup.ShippingInstructions`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDeliverToName()`

Get `CartDeliveryGroup.DeliverToName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDeliverToName(String deliverToName)`

Set `CartDeliveryGroup.DeliverToName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDeliverToFirstName()`

Get `CartDeliveryGroup.DeliverToFirstName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDeliverToFirstName(String deliverToFirstName)`

Set `CartDeliveryGroup.DeliverToFirstName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDeliverToLastName()`

Get `CartDeliveryGroup.DeliverToLastName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDeliverToLastName(String deliverToLastName)`

Set `CartDeliveryGroup.DeliverToLastName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Address getDeliverToAddress()`

Get `CartDeliveryGroup.DeliverToAddress`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Address` |             |

### `global Decimal getGrandTotalAmount()`

Get `CartDeliveryGroup.GrandTotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalTaxAmount()`

Get `CartDeliveryGroup.TotalTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductAmount()`

Get `CartDeliveryGroup.TotalProductAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalChargeAmount()`

Get `CartDeliveryGroup.TotalChargeAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global CartDeliveryGroupMethodList getCartDeliveryGroupMethods()`

Get all the related [CartExtension.CartDeliveryGroupMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethod.md) objects.

#### Returns

| Type                          | Description                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `CartDeliveryGroupMethodList` | [CartExtension.CartDeliveryGroupMethodList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodList.md) |

### `global String getShipToPhoneNumber()`

Get `CartDeliveryGroup.ShipToPhoneNumber`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setShipToPhoneNumber(String shipToPhoneNumber)`

Set `CartDeliveryGroup.ShipToPhoneNumber`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean getIsDefault()`

Get `CartDeliveryGroup.IsDefault`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global String getCompanyName()`

Get `CartDeliveryGroup.CompanyName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCompanyName(String companyName)`

Set `CartDeliveryGroup.CompanyName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToStreet(String deliverToStreet)`

Set `CartDeliveryGroup.DeliverToStreet`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToCity(String deliverToCity)`

Set `CartDeliveryGroup.DeliverToCity`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToState(String deliverToState)`

Set `CartDeliveryGroup.DeliverToState`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToPostalCode(String deliverToPostalCode)`

Set `CartDeliveryGroup.DeliverToPostalCode`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToCountry(String deliverToCountry)`

Set `CartDeliveryGroup.DeliverToCountry`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToStateCode(String deliverToStateCode)`

Set `CartDeliveryGroup.DeliverToStateCode`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToCountryCode(String deliverToCountryCode)`

Set `CartDeliveryGroup.DeliverToCountryCode`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToLatitude(Decimal deliverToLatitude)`

Set `CartDeliveryGroup.DeliverToLatitude`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToLongitude(Decimal deliverToLongitude)`

Set `CartDeliveryGroup.DeliverToLongitude`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setDeliverToGeocodeAccuracy(String deliverToGeocodeAccuracy)`

Set `CartDeliveryGroup.DeliverToGeocodeAccuracy`.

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
