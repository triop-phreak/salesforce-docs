---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa00f68a843911a353d64ad574bbdc5a2835080975d24783bfefa00b80de087
title: OrderItemSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_orderitemspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderitemspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43805a4b3f28fd2e18ce7aba0dfd4a3d9b9a199b908a2e6173931736d9106cf4
products:
  - Consumer Goods
---
# OrderItemSpec

Each row represents the configuration for an order product type (for example, Standard, Return, or Free). It defines the specific pricing logic and inventory deduction or addition rules for accurate order fulfillment.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllowQuantityModification

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether you can modify an order item quantity.

Possible values are:

-   `No`
-   `None`
-   `OnlyDecrease`
-   `OnlyIncrease`
-   `Yes`

### DefaultLogisticUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the default logistic unit for displaying and increasing quantities on mobile devices.

Possible values are:

-   `ConsumerUnit`
-   `OrderUnit`
-   `PriceUnit`
-   `StockTakingUnit`

### DefaultScanUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the default unit of measure of a product that's added using barcode scanning.

Possible values are:

-   `ConsumerUnit`
-   `Layer`
-   `None`
-   `Pallet`
-   `SalesUnit`

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the order item specification.

### DisplaySequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display order of the order item specification.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The business unit of the order item specification.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### InventoryOverrunBehavior

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the action to take when an inventory limit is exceeded.

Possible values are:

-   `Allow`
-   `Block`
-   `Warn`

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the order specification is active.

### IsClosedAuthorizationList

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether you can add products from authorized customer listings or assortments. When enabled, only listed products can be ordered.

### IsInventoryApplicable

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether user inventory relationships and attributes are considered.

### IsManualProdtAddAllowed

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether items using this specification can be manually added to orders on the mobile devices. When unchecked (false), items can only be added through automated processes or pre-population.

### IsMdseLimitApplicable

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether merchandise limits are considered during the transaction.

### IsOrderRoundingExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether automatic rounding of order quantities is applicable to order items. If this option is selected, the quantity entered for order items isn't rounded even if automatic rounding quantity is enabled in the order specification.

### IsPriceOverriden

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the pricing engine price is overridden with a manually defined special price.

### IsProdtDeliveryStateConsidered

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the delivery state of a product is considered when an order is created. If this option is selected, then you can't order products that don't have a valid delivery state. For example, sales reps must be able to add returned goods to an order even if the product isn't available. So, this option isn't selected for order item specifications used for sales returns.

### ItemPricingGroup

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The classification of the order item template for pricing calculations.

Possible values are:

-   `Delivery`
-   `FreeItem`
-   `Return`
-   `ReturnResale`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LogisticCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the category of logistic unit to show in addition to the default unit of measure.

Possible values are:

-   `All`
-   `Order`
-   `Stocktaking`

### MaximumQuantity

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum quantity that can be ordered for an order item.

### MaximumQuantityValidationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether an order item can exceed a maximum quantity when you release an order.

Possible values are:

-   `No`
-   `Warning`
-   `Yes`

### MdseLimitOverrunBehavior

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the action to take when a merchandise limit is exceeded.

Possible values are:

-   `Allow`
-   `Block`
-   `Warn`

### ModificationReasonBehavior

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether to enter a reason for modifying the order quantity.

Possible values are:

-   `Mandatory`
-   `NotRequired`
-   `Optional`

### MovementType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the direction of inventory movement when order items are added.

Possible values are:

-   `In`
-   `None`
-   `Out`

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PriceImpact

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The impact of the item template on the total order value. Valid values are Additive, Neutral, and Subtractive.

Possible values are:

-   `Additive`
-   `Neutral`
-   `Subtractive`

### QuantitySuggestionMethod

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the quantity suggestion type for order items.

Possible values are:

-   `DeliveredQuantity`
-   `No`
-   `None`
-   `OrderedQuantity`

### ScanQuantityIncrement

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the quantity increment (in integer units) applied each time a product is scanned into an order. Default value is 1.

### ScanUnitBehavior

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the behavior for unit of measure selection while scanning on mobile devices.

Possible values are:

-   `Barcode`
-   `Current`
-   `Standard`

### ShortDescription

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The abbreviated text (max 20 characters) for displaying on mobile devices with limited screen space.

### ShouldAllowZeroQuantitySave

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether order items are stored even if the quantity is zero.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderItemSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[OrderItemSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[OrderItemSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
