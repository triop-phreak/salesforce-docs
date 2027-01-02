---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1ca7168cdad75a9085e8f35df9e8c66aa550b20d9824ab5ec2818431b074e07
title: CartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4099c250e154f32f78871d89f7a77886160df5916d11dc988fb7db1a5d66b7cb
products:
  - Salesforce Platform
---

# CartItem

Represents an item in a `WebCart` that’s active in a store built with B2B. Cart item can be of type `Product` or `Charge`.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartItem object is available only if the B2B Commerce license is enabled.

## Fields

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Non-itemized adjustments for this cart item.

### AdjustmentTaxAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The tax that’s calculated on the `AdjustmentAmount`.

### BillingFrequency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Specifies how often a subscription is billed.
- **Possible values:**
  - **Annual** — Annual
  - **MilestonePlan** — MilestonePlan
  - **Monthly** — Monthly
  - **Quarterly** — Quarterly
  - **Semi-Annual** — Semi-Annual

### CartActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** CartAction
- **Relationship type:** relationship
- **Refers to:** CartAction

### CartDeliveryGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the `CartDeliveryGroup` that’s associated with a cart item.

This field is a relationship field.
- **Relationship name:** CartDeliveryGroup
- **Relationship type:** relationship
- **Refers to:** [CartDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroup.html)

### CartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the `WebCart` that’s associated with a cart item.

This field is a relationship field.
- **Relationship name:** Cart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### ChildProductCount

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The total number of child products associated with this cart item. If a child product is a bundle, its own `ChildProductCount` is included in this total. For simple products that don’t have any child products, the `ChildProductCount` value is zero.
- **Default value:** 0

### DistributedAdjustmentAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** A calculated field that determines the amount of a cart-wide promotional adjustment when distributed across all items in the cart. This field is for display purposes only and is valid only during checkout.

You receive $10 off, and there are 5 items in the cart. The distributed adjustment is (-$2).
- **Default value:** 0

### DistributedAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** A calculated field that determines the amount of a cart-wide tax adjustment due to promotions when distributed across all items in the cart.

EXAMPLE: Your discount causes a cart-wide tax reduction of (-$10), and there are 5 items in the cart. The distributed tax adjustment is (-$2).
- **Default value:** 0

### EndQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Indicates the final asset quantity when the subscription is modified or when it ends.

### FirstPymtPriceAfterAdjustments

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0

### FirstPymtTax

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The tax for the first term price for term-based subscription products. The tax amount for a non-subscription product or a non-term subscription product.

### GrossAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The gross amount of the price adjustment on the cart item (tax inclusive). This is available in API version 55.0 and later.

### GrossUnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The gross amount of the unit price for a cart item (tax inclusive). This is available in API version 55.0 and later.

### IsShippingChargeNotApplicable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Indicates whether shipping charges are applicable (`true`) or not (`false`) to the cart item. The default value is `false`.
- **Default value:** false

### ItemizedAdjustmentAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** A calculated field that determines the total amount of promotional adjustments that are specific to an item.

EXAMPLE: One cart item has one discount code for $10 off. Your itemized adjustment amount is (-$10) for that item.
- **Default value:** 0

### ItemizedAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** A calculated field that determines the total amount of promotion-related tax adjustments that are specific to an item.

EXAMPLE: One cart item has one discount code for $10 off. This reduces the tax on that item by (-$2). Your itemized adjustment tax amount is (-$2) for that item.
- **Default value:** 0

### ListPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The original price of the cart item. Typically shown with a line through it. List price is shown only when it’s higher than the negotiated price. If the list price is the same or lower, it isn’t shown to the buyer.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this `CartItem` record. `Name` can be up to 255 characters.

### NetAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The net amount of the price adjustment made on the cart item (tax exclusive). This is available in API version 55.0 and later.

### NetUnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The net amount of the unit price for the cart item (tax exclusive). This is available in API version 55.0 and later.

### NetUnitPriceAfterAdjustments

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The net unit price for a cart item, after all tier and promotional price adjustments are applied.

### ParentCartItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the cart item's parent `CartItem`. The value is empty if the item is a top-level cart item.

This field is a relationship field.
- **Relationship name:** ParentCartItem
- **Relationship type:** relationship
- **Refers to:** [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html)

### PerUnitWeight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Weight per unit of this cart item, in the unit specified by `WeightUnit`.

### PeriodBoundary

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The. Default value is .
- **Possible values:**
  - **AlignToCalendar** — AlignToCalendar
  - **Anniversary** — Anniversary
  - **DayOfPeriod** — DayOfPeriod
  - **LastDayOfPeriod** — LastDayOfPeriod

### PeriodBoundaryDay

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The .

### PeriodBoundaryStartMonth

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The. Default value is .
- **Possible values:**
  - **1** — 1 — January
  - **10** — 10 — October
  - **11** — 11 — November
  - **12** — 12 — December
  - **2** — 2 — February
  - **3** — 3 — March
  - **4** — 4 — April
  - **5** — 5 — May
  - **6** — 6 — June
  - **7** — 7 — July
  - **8** — 8 — August
  - **9** — 9 — September

### PricebookEntryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The ID of the price book entry for the product.

This field is a relationship field.
- **Relationship name:** PricebookEntry
- **Relationship type:** relationship
- **Refers to:** [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html)

### PricingContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** PricingContract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### PricingSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### PricingTermCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** A calculated field that indicates the number of pricing terms in the subscription.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of a product type cart item. Cart items can be of type `PRODUCT` or `CHARGE`.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductClass

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The product class of the cart item. Default value is `Simple`.
- **Possible values:**
  - **Bundle** — Bundle
  - **Set** — Set
  - **Simple** — Simple
  - **Variation** — Variation
  - **VariationParent** — VariationParent

### ProductRelatedComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the cart item's `ProductRelatedComponent`. The `ProductRelatedComponent` represents a product that is included in a product bundle, a set, or a product and an add-on. The `ProductRelatedComponent` is empty if the item is a top-level cart item.

This field is a relationship field.
- **Relationship name:** ProductRelatedComponent
- **Relationship type:** relationship
- **Refers to:** [ProductRelatedComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelatedcomponent.html)

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The ID of the product relationship type that defines the relationship between a product bundle and its child product.

This field is a relationship field.
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The ID of the model used to sell a product.

This field is a relationship field.
- **Relationship name:** ProductSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### ProductValidationKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The product validation key of the cart item.

### ProrationPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The ID of the proration policy, which defines how prices are calculated for each time period within a subscription term.

This field is a relationship field.
- **Relationship name:** ProrationPolicy
- **Relationship type:** relationship
- **Refers to:** [ProrationPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prorationpolicy.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The number of a given cart item in a cart.

### QuoteLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** ID of the associated quote line item. Applicable only if the cart is created from a quote.
- **Relationship name:** QuoteLineItem
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### SalesPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The discounted price of a cart item.

### SellingModelType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The type of the product selling model associated with a term-based subscription product.

The default value is `OneTime`.
- **Possible values:**
  - **Evergreen** — Evergreen
  - **OneTime** — OneTime (default)
  - **TermDefined** — TermDefined
- **Default value:** OneTime

### Sku

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Shelf-Keeping Unit ID of a cart item.

### StartQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Indicates the initial asset quantity when the subscription starts.

### StockCheckMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Determines how inventory is assessed for a cart item that’s part of a bundle or set.
- **Possible values:**
  - **ChildProducts** — ChildProducts — Inventory is assessed based on the child product or products.
  - **ParentProduct** — ParentProduct — Inventory is assessed based on the parent product.

### SubType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Specifies the subtype of the product.
- **Possible values:**
  - **Bonus** — Bonus — Bonus product.
  - **GiftWrap** — GiftWrap — Gift wrapped product.

### SubscriptionTerm

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The number of terms (years or months, for example) in the subscription.

### TaxTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The ID of the related tax treatment for the cart item. This field is available with Subscription Management.

This field is a relationship field.
- **Relationship name:** TaxTreatment
- **Relationship type:** relationship
- **Refers to:** [TaxTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxtreatment.html)

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The total amount of all promotional adjustments on the item, both distributed and itemized.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total cost of this cart item, including taxes and adjustments.

### TotalFirstPymtAdjAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The total adjustment amount for the first payment of a term-based susbcription product. The TotalAdjustmentAmount for non-subscription products and non-term based subscription products.

### TotalFirstPymtListPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The first-payment amount for a term-based subscription product, based on the product's ListPrice. This is the same value as TotalListPrice for non-subscription products or non-term based subscription products. This price is only for comparison, and not the price at which the buyer purchases a product.

### TotalFirstPymtPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The first term price for term-based subscription products. The price of a line item for non-subscription products and non-term based subscription products. This price includes price adjustments and excludes taxes.

### TotalLineAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total amount for this cart item, based on sales price and quantity.

### TotalLineFirstPymtAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The first term price for term-based subscripiton products, calculated based on the sales price and quantity, before any price adjustments are made. This is the same value as TotalLineAmount for non-subscription products and non-term based subscription products.

### TotalLineFirstPymtTaxAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The tax on the first payment amount, after price adjustments, for term-based subscription products. The tax on the price of the product for non-subscription products and non-term based subscription products. Taxes are also calculated on the delivery charge items. This field is a calculated field.
- **Default value:** 0

### TotalLineGrossAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The total gross amount of the line item (tax inclusive). This is available in API version 55.0 and later.

### TotalLineNetAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The total net amount of the line item (tax exclusive). This is available in API version 55.0 and later.

### TotalLineTaxAmount

- **Type:** currency
- **Properties:** Defaulted on create, Filter, Nillable, Sort
- **Description:** Total tax amount for `TotalLineAmount`.
- **Default value:** 0

### TotalListPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total amount for this cart item, based on `ListPrice`. We provide this value for comparison. It's not the price that the buyer is paying.

### TotalPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total amount for this cart item, including adjustments but excluding taxes.

  **note:** Although this field is Nillable, if you want to use [Commerce Webstore Cart Promotions](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_promotions.htm), this field is required.

### TotalPriceAfterAllAdjustments

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Total price after all price adjustments are applied.

  **note:** Although this field is Nillable, if you want to use [Commerce Webstore Cart Promotions](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_promotions.htm), this field is required.

### TotalPriceTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Total tax amount for a cart item before promotional adjustments, including quantity-based adjustments.

### TotalPromoAdjustmentAmount

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Total itemized and distributed adjustment amount in cart (only for promotions).
- **Default value:** 0

### TotalPromoAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** Total itemized and distributed adjustment tax amount in cart (only for promotions).

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total tax amount for this cart item. This value includes taxes for both `TotalLineAmount` and `AdjustmentAmount`.

### TotalWeight

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Total weight of this cart item, in the unit specified by `WeightUnit`.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The `CartItem` type.
- **Possible values:**
  - **Product** — Product
  - **Charge** — Charge

### UnitAdjustedPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Price per quantity unit after a tier discount or surcharge is applied.

### UnitAdjustedPriceWithItemAdj

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Unit price, including both tier and item level discounts, for the item.

### UnitAdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Tier discount or surcharge to apply to a quantity unit. This amount is added to the `SalesPrice` to get the `UnitAdjustedPrice`.

### UnitItemAdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Item level adjustments made to the unit price for the item.

### UnitPriceAfterAdjustments

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The unit price for a cart item, after tier and promotional price adjustments are applied.

### WeightUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Unit of measurement for the weight of the cart item.
- **Possible values:**
  - **Grams** — Grams
  - **Kilograms** — Kilograms
  - **Ounces** — Ounces
  - **Pounds** — Pounds

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CartItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

