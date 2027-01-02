---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 272c75342e6286255748fe7f23f0512c95efb2353d393c5972634dd4b586b38f
title: CartExtension.CartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 633507d5d1c0a3a2ccf2a455633778cec32b6f99047297205d1caab2798003f2
products:
  - B2B Commerce
---
# CartExtension.CartItem

This Apex object represents an in-memory `CartItem` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitem.htm)

## Constructors

### `global CartItem(SalesItemTypeEnum salesItemType, CartDeliveryGroup cartDeliveryGroup, String name)`

Constructor for `CartItem` object. All arguments are required.

#### Parameters

| Param               | Description                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `salesItemType`     | Initial value for `CartItem.Type`.                                                                                                                       |
| `cartDeliveryGroup` | Initial [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) object related to this object. Its ID will be saved in `CartItem.CartDeliveryGroupId`. |
| `name`              | Initial value for `CartItem.Name`.                                                                                                                       |

---

## Methods

### `global CartDeliveryGroup getCartDeliveryGroup()`

Get the [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) object whose ID was saved in `CartItem.Id`.

#### Returns

| Type                | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `CartDeliveryGroup` | [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) |

### `global void setCartDeliveryGroup(CartDeliveryGroup cartDeliveryGroup)`

Set the related [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) object whose ID is stored in `CartItem.Id` on save.

#### Returns

| Type   | Description                                               |
| ------ | --------------------------------------------------------- |
| `void` | [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) |

### `global SalesItemTypeEnum getType()`

Get `CartItem.Type`.

#### Returns

| Type                | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `SalesItemTypeEnum` | [CartExtension.SalesItemTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SalesItemTypeEnum.md) |

### `global String getName()`

Get `CartItem.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `CartItem.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getProduct2Id()`

Get `CartItem.Product2Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setProduct2Id(ID productId)`

Set `CartItem.Product2Id`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getSku()`

Get `CartItem.Sku`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setSku(String sku)`

Set `CartItem.Sku`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getQuantity()`

Get `CartItem.Quantity`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setQuantity(Decimal quantity)`

Set `CartItem.Quantity`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getListPrice()`

Get `CartItem.ListPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setListPrice(Decimal listPrice)`

Get `CartItem.ListPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getSalesPrice()`

Get `CartItem.SalesPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setSalesPrice(Decimal salesPrice)`

Set `CartItem.SalesPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitAdjustedPrice()`

Get `CartItem.UnitAdjustedPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitAdjustedPrice(Decimal unitAdjustedPrice)`

Set `CartItem.UnitAdjustedPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setUnitItemAdjustmentAmount(Decimal unitItemAdjustmentAmount)`

Set `CartItem.UnitItemAdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitItemAdjustmentAmount()`

Get `CartItem.UnitItemAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitAdjustedPriceWithItemAdj(Decimal unitAdjustedPriceWithItemAdj)`

Set `CartItem.UnitAdjustedPriceWithItemAdj`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitAdjustedPriceWithItemAdj()`

Get `CartItem.UnitAdjustedPriceWithItemAdj`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalListPrice(Decimal totalListPrice)`

Set `CartItem.TotalListPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalListPrice()`

Get `CartItem.TotalListPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalPrice()`

Get `CartItem.TotalPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalPrice(Decimal totalPrice)`

Set `CartItem.TotalPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getNetUnitPrice()`

Get `CartItem.NetUnitPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setNetUnitPrice(Decimal netUnitPrice)`

Set `CartItem.NetUnitPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getGrossUnitPrice()`

Get `CartItem.GrossUnitPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setGrossUnitPrice(Decimal grossUnitPrice)`

Set `CartItem.GrossUnitPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalLineTaxAmount()`

Get `CartItem.TotalLineTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getItemizedAdjustmentAmount()`

Get `CartItem.ItemizedAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getDistributedAdjustmentAmount()`

Get `CartItem.DistributedAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getAdjustmentAmount()`

Get `CartItem.AdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentAmount(Decimal adjustmentAmount)`

Set `CartItem.AdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setTotalPromoAdjustmentAmount(Decimal totalPromoAdjustmentAmount)`

Set `CartItem.TotalPromoAdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalPromoAdjustmentAmount()`

Get `CartItem.TotalPromoAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalTaxAmount()`

Get `CartItem.TotalTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalLineAmount()`

Get `CartItem.TotalLineAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalLineAmount(Decimal totalLineAmount)`

Set `CartItem.TotalLineAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAmount()`

Get `CartItem.TotalAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getItemizedAdjustmentTaxAmount()`

Get `CartItem.ItemizedAdjustmentTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getDistributedAdjustmentTaxAmount()`

Get `CartItem.DistributedAdjustmentTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getAdjustmentTaxAmount()`

Get `CartItem.AdjustmentTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAdjustmentTaxAmount(Decimal adjustmentTaxAmount)`

Set `CartItem.AdjustmentTaxAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalPriceAfterAllAdjustments()`

Get `CartItem.TotalPriceAfterAllAdjustments`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalPriceAfterAllAdjustments(Decimal totalPriceAfterAllAdjustments)`

Set `CartItem.TotalPriceAfterAllAdjustments`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitAdjustmentAmount()`

Get `CartItem.UnitAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitAdjustmentAmount(Decimal unitAdjustmentAmount)`

Set `CartItem.UnitAdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAdjustmentAmount()`

Get `CartItem.TotalAdjustmentAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalAdjustmentAmount(Decimal totalAdjustmentAmount)`

Set `CartItem.TotalAdjustmentAmount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CartItemPriceAdjustmentList getCartItemPriceAdjustments()`

Get all [CartExtension.CartItemPriceAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustment.md) objects associated with the current `CartItem`. Specifically, fetch `CartItemPriceAdjustment` instances where the `CartItemPriceAdjustment.CartItem` matches the ID of the current `CartItem`.

#### Returns

| Type                          | Description                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `CartItemPriceAdjustmentList` | [CartExtension.CartItemPriceAdjustmentList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustmentList.md) |

### `global CartTaxList getCartTaxes()`

Get all [CartExtension.CartTax](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.md) objects associated with the current `CartItem`. Specifically, fetch `CartTax` instances where the `CartTax.CartItem` matches the ID of the current `CartItem`. This method doesn't include tax adjustments that are related to item price adjustments for the `CartItem`, such as `CartTax` related to a `CartItemPriceAdjustment`.

#### Returns

| Type          | Description                                   |
| ------------- | --------------------------------------------- |
| `CartTaxList` | [CartExtension.CartTaxList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTaxList.md) |

### `global Decimal getTotalLineNetAmount()`

Get `CartItem.TotalLineNetAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalLineGrossAmount()`

Get `CartItem.TotalLineGrossAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global ID getProductSellingModelId()`

Get `CartItem.ProductSellingModelId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Integer getSubscriptionTerm()`

Get `CartItem.SubscriptionTerm`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global BillingFrequencyEnum getBillingFrequency()`

Get `CartItem.BillingFrequency`.

#### Returns

| Type                   | Description                                                     |
| ---------------------- | --------------------------------------------------------------- |
| `BillingFrequencyEnum` | [CartExtension.BillingFrequencyEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BillingFrequencyEnum.md) |

### `global void setBillingFrequency(BillingFrequencyEnum billingFrequency)`

Set `CartItem.BillingFrequency`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getPricingTermCount()`

Get `CartItem.PricingTermCount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setPricingTermCount(Decimal pricingTermCount)`

Set `CartItem.PricingTermCount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPricebookEntryId()`

Get `CartItem.PricebookEntryId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPricebookEntryId(ID pricebookEntryId)`

Set `CartItem.PricebookEntryId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getProrationPolicyId()`

Get `CartItem.ProrationPolicyId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setProrationPolicyId(ID prorationPolicyId)`

Set `CartItem.ProrationPolicyId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global SellingModelType getSellingModelType()`

Get `CartItem.SellingModelType`.

#### Returns

| Type               | Description                                             |
| ------------------ | ------------------------------------------------------- |
| `SellingModelType` | [CartExtension.SellingModelType](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SellingModelType.md) |

### `global void setSellingModelType(SellingModelType sellingModelType)`

Set `CartItem.SellingModelType`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitPriceAfterAdjustments()`

Get `CartItem.UnitPriceAfterAdjustments`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitPriceAfterAdjustments(Decimal unitPriceAfterAdjustments)`

Set `CartItem.UnitPriceAfterAdjustments`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getNetUnitPriceAfterAdjustments()`

Get `CartItem.NetUnitPriceAfterAdjustments`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setNetUnitPriceAfterAdjustments(Decimal netUnitPriceAfterAdjustments)`

Set `CartItem.NetUnitPriceAfterAdjustments`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getFirstPymtPriceAfterAdjustments()`

Get `CartItem.FirstPymtPriceAfterAdjustments`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setFirstPymtPriceAfterAdjustments(Decimal firstPymtPriceAfterAdjustments)`

Set `CartItem.FirstPymtPriceAfterAdjustments`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getFirstPymtTax()`

Get `CartItem.FirstPymtTax`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setFirstPymtTax(Decimal firstPymtTax)`

Set `CartItem.FirstPymtTax`.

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
