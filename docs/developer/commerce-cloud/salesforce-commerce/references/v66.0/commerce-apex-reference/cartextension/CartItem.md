---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6f0e83573c34438c24297061952a3c93221d93d23303395678cee1913b20cef
title: CartExtension.CartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 770d2fa4d156ffac79fe04917c1b118ea0a012ad8ed0a2a2a80240a6d873ad50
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

### `global CartItem getParentCartItem()`

Get the Parent [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) object whose ID was saved in `CartItem.Id`.

#### Returns

| Type       | Description                             |
| ---------- | --------------------------------------- |
| `CartItem` | [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) |

### `global void setParentCartItem(CartItem parentCartItem)`

Set the related Parent [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) object whose ID is stored in `CartItem.Id` on save.

#### Returns

| Type   | Description                             |
| ------ | --------------------------------------- |
| `void` | [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) |

### `global CartItemList getChildCartItems()`

Get all the related [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) objects.

#### Returns

| Type           | Description                                     |
| -------------- | ----------------------------------------------- |
| `CartItemList` | [CartExtension.CartItemList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemList.md) |

### `global SalesItemTypeEnum getType()`

Get `CartItem.Type`.

#### Returns

| Type                | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `SalesItemTypeEnum` | [CartExtension.SalesItemTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SalesItemTypeEnum.md) |

### `global CartItemSubTypeEnum getSubType()`

Get `CartItem.SubType`.

#### Returns

| Type                  | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `CartItemSubTypeEnum` | [CartExtension.CartItemSubTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemSubTypeEnum.md) |

### `global void setSubType(CartItemSubTypeEnum subType)`

Set `CartItem.SubType`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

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

| Type | Description        |
| ---- | ------------------ |
| `Id` | ID of the product. |

### `global void setProduct2Id(ID productId)`

Set `CartItem.Product2Id`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getQuoteLineItemId()`

Get `CartItem.QuoteLineItemId`.

#### Returns

| Type | Description                |
| ---- | -------------------------- |
| `Id` | ID of the quote line item. |

### `global void setQuoteLineItemId(Id quoteLineItemId)`

Set `CartItem.QuoteLineItemId`.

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

### `global void setTotalFirstPymtListPrice(Decimal totalFirstPymtListPrice)`

Set `CartItem.TotalFirstPymtListPrice`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalFirstPymtListPrice()`

Get `CartItem.TotalFirstPymtListPrice`.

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

Get `CartItem.ProductSellingModelId`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Integer getSubscriptionTerm()`

Get `CartItem.SubscriptionTerm`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global BillingFrequencyEnum getBillingFrequency()`

Get `CartItem.BillingFrequency`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type                   | Description                                                     |
| ---------------------- | --------------------------------------------------------------- |
| `BillingFrequencyEnum` | [CartExtension.BillingFrequencyEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BillingFrequencyEnum.md) |

### `global void setBillingFrequency(BillingFrequencyEnum billingFrequency)`

Set `CartItem.BillingFrequency`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global PeriodBoundaryEnum getPeriodBoundary()`

Get `CartItem.PeriodBoundary`.

#### Returns

| Type                 | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `PeriodBoundaryEnum` | [CartExtension.PeriodBoundaryEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PeriodBoundaryEnum.md) |

### `global Integer getPeriodBoundaryDay()`

Get `CartItem.PeriodBoundaryDay`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` | Integer     |

### `global Integer getPeriodBoundaryStartMonth()`

Get `CartItem.PeriodBoundaryStartMonth`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` | Integer     |

### `global Decimal getPricingTermCount()`

Get `CartItem.PricingTermCount`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setPricingTermCount(Decimal pricingTermCount)`

Set `CartItem.PricingTermCount`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getPricebookEntryId()`

Get `CartItem.PricebookEntryId`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setPricebookEntryId(ID pricebookEntryId)`

Set `CartItem.PricebookEntryId`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getProrationPolicyId()`

Get `CartItem.ProrationPolicyId`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global void setProrationPolicyId(ID prorationPolicyId)`

Set `CartItem.ProrationPolicyId`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global SellingModelType getSellingModelType()`

Get `CartItem.SellingModelType`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type               | Description                                             |
| ------------------ | ------------------------------------------------------- |
| `SellingModelType` | [CartExtension.SellingModelType](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SellingModelType.md) |

### `global void setSellingModelType(SellingModelType sellingModelType)`

Set `CartItem.SellingModelType`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getUnitPriceAfterAdjustments()`

Get `CartItem.UnitPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setUnitPriceAfterAdjustments(Decimal unitPriceAfterAdjustments)`

Set `CartItem.UnitPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getNetUnitPriceAfterAdjustments()`

Get `CartItem.NetUnitPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setNetUnitPriceAfterAdjustments(Decimal netUnitPriceAfterAdjustments)`

Set `CartItem.NetUnitPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getFirstPymtPriceAfterAdjustments()`

Get `CartItem.FirstPymtPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setFirstPymtPriceAfterAdjustments(Decimal firstPymtPriceAfterAdjustments)`

Set `CartItem.FirstPymtPriceAfterAdjustments`. This method is only available for organizations that have Commerce Subscription Plus enabled.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getFirstPymtTax()`

Get `CartItem.FirstPymtTax`. This method is only available for organizations that have Commerce Subscription Plus enabled.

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

### `global Decimal getTotalFirstPymtPrice()`

Get `CartItem.TotalFirstPymtPrice`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalFirstPymtAdjAmount()`

Get `CartItem.TotalFirstPymtAdjAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global Decimal getTotalLineFirstPymtTaxAmount()`

Get `CartItem.TotalLineFirstPymtTaxAmount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setProductRelatedComponentId(ID productRelatedComponentId)`

Set `CartItem.ProductRelatedComponentId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getProductRelatedComponentId()`

Get `CartItem.ProductRelatedComponentId`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getProductRelationshipTypeId()`

Get `CartItem.ProductRelationshipTypeId`.

#### Returns

| Type | Description                                                                         |
| ---- | ----------------------------------------------------------------------------------- |
| `Id` | ID of the product relationship type between a product bundle and its child product. |

### `global void setProductRelationshipTypeId(Id productRelationshipTypeId)`

Set `CartItem.ProductRelationshipTypeId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global QuantityScaleMethodEnum getQuantityScaleMethod()`

Get `CartItem.QuantityScaleMethod`.

#### Returns

| Type                      | Description                                                           |
| ------------------------- | --------------------------------------------------------------------- |
| `QuantityScaleMethodEnum` | [CartExtension.QuantityScaleMethodEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/QuantityScaleMethodEnum.md) |

### `global void setQuantityScaleMethod(QuantityScaleMethodEnum quantityScaleMethod)`

Set `CartItem.QuantityScaleMethod`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global AssociatedItemPricingEnum getAssociatedItemPricing()`

Get `CartItem.AssociatedItemPricing`.

#### Returns

| Type                        | Description                                                               |
| --------------------------- | ------------------------------------------------------------------------- |
| `AssociatedItemPricingEnum` | [CartExtension.AssociatedItemPricingEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AssociatedItemPricingEnum.md) |

### `global void setAssociatedItemPricing(AssociatedItemPricingEnum associatedItemPricing)`

Set `CartItem.AssociatedItemPricing`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ConfigureDuringSaleEnum getConfigureDuringSale()`

Get `CartItem.ConfigureDuringSale`.

#### Returns

| Type                      | Description                                                           |
| ------------------------- | --------------------------------------------------------------------- |
| `ConfigureDuringSaleEnum` | [CartExtension.ConfigureDuringSaleEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ConfigureDuringSaleEnum.md) |

### `global void setConfigureDuringSale(ConfigureDuringSaleEnum configureDuringSale)`

Set `CartItem.ConfigureDuringSale`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setProductClass(ProductClass productClass)`

Set `CartItem.ProductClass`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ProductClass getProductClass()`

Get `CartItem.ProductClass`.

#### Returns

| Type           | Description                                     |
| -------------- | ----------------------------------------------- |
| `ProductClass` | [CartExtension.ProductClass](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductClass.md) |

### `global void setStockCheckMethod(StockCheckMethod stockCheckMethod)`

Set `CartItem.StockCheckMethod`

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global StockCheckMethod getStockCheckMethod()`

Get `CartItem.StockCheckMethod`.

#### Returns

| Type               | Description                                             |
| ------------------ | ------------------------------------------------------- |
| `StockCheckMethod` | [CartExtension.StockCheckMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StockCheckMethod.md) |

### `global void setPerUnitWeight(Decimal perUnitWeight)`

Set `CartItem.PerUnitWeight`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getPerUnitWeight()`

Get `CartItem.getPerUnitWeight`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` | Decimal     |

### `global void setWeightUnit(String weightUnit)`

Set `CartItem.WeightUnit`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getWeightUnit()`

Get `CartItem.getWeightUnit`.

#### Returns

| Type     | Description   |
| -------- | ------------- |
| `String` | getWeightUnit |

### `global Decimal getTotalWeight()`

Get `CartItem.getTotalWeight`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` | Decimal     |

### `global void setTaxTreatmentId(ID taxTreatmentId)`

Set `CartItem.TaxTreatmentId`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getTaxTreatmentId()`

Get `CartItem.TaxTreatmentId`.

#### Returns

| Type | Description    |
| ---- | -------------- |
| `ID` | TaxTreatmentId |

### `global Boolean getIsShippingChargeNotApplicable()`

Get `CartItem.IsShippingChargeNotApplicable`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

### `global void setIsShippingChargeNotApplicable(Boolean isShippingChargeNotApplicable)`

Set `CartItem.IsShippingChargeNotApplicable`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CartItemAttributeList getCartItemAttributes()`

Get the attributes of this cart item.

#### Returns

| Type                    | Description                                                       |
| ----------------------- | ----------------------------------------------------------------- |
| `CartItemAttributeList` | [CartExtension.CartItemAttributeList](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemAttributeList.md) |

### `global ID getPricingContractId()`

Get `CartItem.PricingContractId`. This method throws `NoAccessException` if Commerce Contract Pricing is disabled for the org.

#### Returns

| Type | Description                                     |
| ---- | ----------------------------------------------- |
| `Id` | ID of the contract used to price the cart item. |

### `global void setPricingContractId(Id pricingContractId)`

Set `CartItem.PricingContractId`. This method throws `NoAccessException` if Commerce Contract Pricing is disabled for the org.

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
