---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82ec6dad1130432dd47884186170f2143deff69cb9815a9e87ca38a08179fa14
title: CartExtension.CartDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartDeliveryGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca0d3dd5a107cd6891869b542df4ad980a188b36ba1af52b127de6082645606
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

**note:** The `DeliveryMethodId` field is deprecated in API version 64.0 and will be removed in API version 66.0. Instead, use the `DeliveryMethodId` field on the CartDeliveryGroupMethod object.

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

### `global Boolean getIsGift()`

Get `CartDeliveryGroup.IsGift`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void setIsGift(Boolean isGift)`

Set `CartDeliveryGroup.IsGift`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGiftMessage()`

Get `CartDeliveryGroup.GiftMessage`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGiftMessage(String giftMessage)`

Set `CartDeliveryGroup.setGiftMessage`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGiftToName()`

Get `CartDeliveryGroup.GiftToName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGiftToName(String giftToName)`

Set `CartDeliveryGroup.GiftToName`.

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
