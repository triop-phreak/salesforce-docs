---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c36939f013fca6699d243261f95aaee0dd7f94b517060a71734ca80d1b674c08
title: CartExtension.Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/Cart.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a60ea86af255dc13412507286ac25ea9a2890d5f522f85e4335c46d2ae0a408
products:
  - B2B Commerce
---
# CartExtension.Cart

This Apex object represents an in-memory `WebCart` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.<br />To write Apex tests, use [CartExtension.CartTestUtil](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTestUtil.md).
<br />See [Object Reference: WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm)

## Methods

### `global String getName()`

Get `WebCart.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `WebCart.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getWebStoreId()`

Get `WebCart.WebStoreId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getAccountId()`

Get `WebCart.AccountId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getOwnerId()`

Get `WebCart.OwnerId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global CartStatusEnum getStatus()`

Get `WebCart.Status`.

#### Returns

| Type             | Description                                         |
| ---------------- | --------------------------------------------------- |
| `CartStatusEnum` | [CartExtension.CartStatusEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartStatusEnum.md) |

### `global String getCurrencyIsoCode()`

Get `WebCart.CurrencyIsoCode`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global Decimal getTotalListAmount()`

Get `WebCart.TotalListAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductAmount()`

Get `WebCart.TotalProductAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalChargeAmount()`

Get `WebCart.TotalChargeAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalCartLevelAdjAmount()`

Get `WebCart.TotalCartLevelAdjAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductItemAdjAmount()`

Get `WebCart.TotalProductItemAdjAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global String getOrderReferenceNumber()`

Get `WebCart.OrderReferenceNumber`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getGuestEmailAddress()`

Get `WebCart.GuestEmailAddress`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestEmailAddress(String guestEmailAddress)`

Set `WebCart.GuestEmailAddress`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGuestPhoneNumber()`

Get `WebCart.GuestPhoneNumer`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestPhoneNumber(String guestPhoneNumber)`

Set `WebCart.GuestPhoneNumer`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGuestFirstName()`

Get `WebCart.GuestFirstName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestFirstName(String guestFirstName)`

Set `WebCart.GuestFirstName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGuestLastName()`

Get `WebCart.GuestLastName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestLastName(String guestLastName)`

Set `WebCart.GuestLastName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getGuestSecondName()`

Get `WebCart.GuestSecondName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestSecondName(String guestSecondName)`

Set `WebCart.GuestSecondName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getPoNumber()`

Get `WebCart.PoNumber`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setPoNumber(String poNumber)`

Set `WebCart.PoNumber`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPaymentMethodId()`

Get `WebCart.PaymentMethodId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPaymentMethodId(ID paymentMethodId)`

Set `WebCart.PaymentMethodId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPaymentGroupId()`

Get `WebCart.PaymentGroupId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPaymentGroupId(ID paymentGroupId)`

Set `WebCart.PaymentGroupId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAmountAfterAllAdjustments()`

Get `WebCart.TotalAmountAfterAllAdjustments`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductCount()`

Get `WebCart.TotalProductCount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalTaxAmount()`

Get `WebCart.TotalTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalPromoAdjustmentAmount()`

Get `WebCart.TotalPromoAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getGrandTotalAmount()`

Get `WebCart.GrandTotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Address getBillingAddress()`

Get `WebCart.BillingAddress`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Address` |             |

### `global CartItemList getCartItems()`

Get all the related [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) objects.

#### Returns

| Type           | Description                                     |
| -------------- | ----------------------------------------------- |
| `CartItemList` | [CartExtension.CartItemList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemList.md) |

### `global CartValidationOutputList getCartValidationOutputs()`

Get all the related [CartExtension.CartValidationOutput](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutput.md) objects.

#### Returns

| Type                       | Description                                                             |
| -------------------------- | ----------------------------------------------------------------------- |
| `CartValidationOutputList` | [CartExtension.CartValidationOutputList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutputList.md) |

### `global CartAdjustmentGroupList getCartAdjustmentGroups()`

Get all the related [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md) objects.

#### Returns

| Type                      | Description                                                           |
| ------------------------- | --------------------------------------------------------------------- |
| `CartAdjustmentGroupList` | [CartExtension.CartAdjustmentGroupList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroupList.md) |

### `global CartAdjustmentBasisList getCartAdjustmentBases()`

Get all the related [CartExtension.CartAdjustmentBasis](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.md) objects.

#### Returns

| Type                      | Description                                                           |
| ------------------------- | --------------------------------------------------------------------- |
| `CartAdjustmentBasisList` | [CartExtension.CartAdjustmentBasisList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasisList.md) |

### `global CartDeliveryGroupList getCartDeliveryGroups()`

Get all the related [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) objects.

#### Returns

| Type                    | Description                                                       |
| ----------------------- | ----------------------------------------------------------------- |
| `CartDeliveryGroupList` | [CartExtension.CartDeliveryGroupList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupList.md) |

### `global TaxLocaleTypeEnum getTaxType()`

Get `WebCart.TaxType`.

#### Returns

| Type                | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `TaxLocaleTypeEnum` | [CartExtension.TaxLocaleTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxLocaleTypeEnum.md) |

### `global Boolean isSecondary()`

Get `WebCart.IsSecondary`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global String getGuestCompanyName()`

Get `WebCart.GuestCompanyName`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setGuestCompanyName(String guestCompanyName)`

Set `WebCart.GuestCompanyName`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalProductListAmount()`

Get `WebCart.TotalProductListAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalSubProductCount()`

Get `WebCart.TotalSubProductCount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getFirstPymtGrandTotalAmount()`

Get `WebCart.FirstPymtGrandTotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getFirstPymtTotalTaxAmount()`

Get `WebCart.FirstPymtTotalTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global String getInventoryReservationIdentifier()`

Get `WebCart.InventoryReservationIdentifier`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setInventoryReservationIdentifier(String inventoryReservationIdentifier)`

Set `WebCart.InventoryReservationIdentifier`.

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
