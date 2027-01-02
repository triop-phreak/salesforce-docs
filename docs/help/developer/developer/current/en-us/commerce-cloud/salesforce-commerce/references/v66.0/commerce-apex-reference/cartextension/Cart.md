---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20cdea96d0ffcf648cc190098d713b05bfb7a796ac9b489d129bd7d7c8209e27
title: CartExtension.Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/Cart.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e106c0804e84f9327d0999ec8540f7248c499fb5550f6003127f6c3539b83a0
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

### `global String getDescription()`

Get `WebCart.Description`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDescription(String description)`

Set `WebCart.Description`.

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

### `global Decimal getTotalChargeItemAdjAmount()`

Get `WebCart.TotalChargeItemAdjAmount`.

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

### `global CartItemList getCartItems(Boolean includeChildren)`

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

### `global Decimal getTotalProductFirstPymtTaxAmount()`

Get `WebCart.TotalProductFirstPymtTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalChargeFirstPymtTaxAmount()`

Get `WebCart.TotalChargeFirstPymtTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductFirstPymtAmount()`

Get `WebCart.TotalProductFirstPymtAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalProductFirstPymtAmountWithTax()`

Get `WebCart.TotalProductFirstPymtAmountWithTax`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalChargeFirstPymtAmount()`

Get `WebCart.TotalChargeFirstPymtAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalChargeFirstPymtAmountWithTax()`

Get `WebCart.TotalChargeFirstPymtAmountWithTax`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalFirstPymtAmount()`

Get `WebCart.TotalFirstPymtAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalFirstPymtListAmount()`

Get `WebCart.TotalFirstPymtListAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setInventoryReservationIdentifier(String inventoryReservationIdentifier)`

Set `WebCart.InventoryReservationIdentifier`.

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
