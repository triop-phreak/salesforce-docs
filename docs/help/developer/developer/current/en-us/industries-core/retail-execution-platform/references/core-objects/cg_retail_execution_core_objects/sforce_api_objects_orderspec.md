---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba75afd9b40d510c492bde089b2dda59e51100adbe8bff27131375bfd1d42ec
title: OrderSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_orderspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d721bc7bcae9aa9b4e3019d870d33799413b338b215af33bb09d2b39e17d006e
products:
  - Consumer Goods
---
# OrderSpec

Each row represents the complete specification for an order type such as Standard or Return Order. It defines the allowed product assortments, promotion eligibility, and inventory tracking rules during order fulfillment.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllowedOrdererTypes

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Define the type of orderers allowed for a specific order template.

### AuthorizationListFinding

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The method used by the product authorization and listing algorithm to determine which products a customer can order.

Possible values are:

-   `CombineAll`
-   `FirstMatch`

### BarcodeScanBehavior

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Define the behavior of barcode scanning of products.

Possible values are:

-   `AddBatchNumber`
-   `OnlySelect`
-   `SelectIncrease`
-   `UserExit`

### CanUpdatePurchaseNumber

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the Purchase Number can be modified in the mobile app or not.

### CnclReasons

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Provides a set of reasons as values to choose the cancellation reason.

### CreationPlatform

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Provides options to define in which platform this template can be used for creating new sales documents.

Possible values are:

-   `Both`
-   `Laptop`
-   `Mobility`

### DeliveryDateCalculation

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines the rule for calculating and validating delivery dates.

Possible values are:

-   `None`
-   `Standard`

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Stores the description based on the user-specific language.

### DisplaySequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The numeric value that defines display order of templates in lists.

### DisposalListProposal

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Provides options to define how the disposal list should be built for this sales document.

Possible values are:

-   `None`
-   `Proposal`
-   `Talon`
-   `UserExit`

### DocumentTransactionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Provides options to specify how to handle payments related to a sales document.

Possible values are:

-   `CashInvoice`
-   `CashOrder`
-   `CreditInvoice`
-   `CreditMemo`
-   `CreditOrder`
-   `InvoiceCashInvoice`
-   `InvoiceCreditInvoice`
-   `NonValuatedDeliveryNote`
-   `NoPayment`
-   `NoPaymentOrder`
-   `ValuatedDeliveryNote`
-   `VanSalesCashInvoice`
-   `VanSalesNoPaymentInvoice`

### DocumentType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Provides options to specify the type of the order document to distinguish between Direct Store Delivery (DSD) and non-DSD order entries.

Possible values are:

-   `CashCheckIn`
-   `CashCheckOut`
-   `Delivery`
-   `Invoice`
-   `OrderEntry`
-   `ProductCheckIn`
-   `ProductCheckOut`
-   `TruckAudit`

### DoesAllowDlvrDateAdj

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Determines if order can be manually edited/adopted or only viewed and released.

### DoesAllowHdrDiscount

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether users can enter a discount at the order header level, thereby, applying it to the entire order instead of applying it at the line item level only.

### DoesIncludeFormerItem

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Automatically adds items from previous orders of the same customer using the same order template.

### IncludeAuthorizationList

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Provides a set of values to determine whether assortments are considered or ignored when auto-suggesting products for the proposal list.

Possible values are:

-   `No`
-   `UserExit`
-   `Yes`

### IncludeOutOfStock

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Includes out-of-stock products to the proposal list, thereby, allowing users to place advance orders for items currently unavailable.

Possible values are:

-   `Add`
-   `AddAndPresetQuantity`
-   `No`
-   `PresetQuantity`

### IncludePromotions

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Includes products with active promotions to the proposal list, thereby, highlighting the promotional items to increase uptake.

Possible values are:

-   `No`
-   `UserExit`
-   `Yes`

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the business unit.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The attribute used to enable or disable the current template.

### IsCnclReasonRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Provides a checkbox to mandate cancel reasons.

### IsDeletionAllowed

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether it is allowed to delete any object of that template or not.

### IsFulfillmentAcctRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a wholesaler or broker reference is required for the sales documents of the template. Use in indirect sales scenarios to ensure that a wholesaler or distributor is selected before an order is saved or released.

### IsInventoryFilterConsidered

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Provides additional filtering rules for inventory-based product proposals.

### IsLocationAuthListEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to include location-based product authorization lists when filtering products (true) or not (false).

### IsMobileRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether an order record is relevant for mobile device synchronization or not.

### IsOrderSpecAsrmtFltrCsdn

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Provides additional filtering options for order specification assortments.

### IsOrderSpecAsrmtIncluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Defines assortment rules specific to order documents.

### IsPricingInfoStored

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the pricing information is stored on the order or order item. Used for printing and print previews.

### IsPricingLogGenerated

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the pricing engine generates execution logs for this order type.

### IsProdtFldStatusConsidered

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the field state should be considered while adding a product to the disposal list or not.

### IsStockDisplayed

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Determines whether current stock levels or quota information is displayed in the mobile application's disposal list.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LookbackPeriodInDays

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Defines how many days in the past to consider when proposing products from historical orders.

### MaxLeadTime

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Maximum lead time in days for delivery date calculation and validation.

### MaxOrderValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** A validation option that defines maximum allowed total order value.

### MinLeadTime

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Minimum lead time in days for delivery date calculation and validation.

### MinOrderValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** A validation option that defines minimum required total order value.

### MobileProductLevelGrouping

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A setting that determines how order items are grouped in mobile application.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the order template.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PriceCalcDateSource

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The base date used for complex price calculation. Valid values are Order Date and Delivery Date.

Possible values are:

-   `DeliveryDate`
-   `OrderDate`

### PricingRecalculationPolicy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The recalculation behavior when the calculation date differs from the current date. Valid values include Yes, No, Notify, and Always Calculate.

Possible values are:

-   `AlwaysCalculate`
-   `No`
-   `Yes`
-   `YesNotify`

### PricingType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The pricing category of the order template.

Possible values are:

-   `Contract`
-   `Donate`
-   `FreeOfCharge`
-   `Refusal`
-   `Return`
-   `Sample`
-   `Standard`

### ReferencedApprovalStatus

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Order status values that represent an approval required phase and when a order created from this specification enters one of these statuses the system treats it as awaiting supervisor action.

### ShouldAutoSelectPromotion

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates which promotion is automatically preselected when creating an order from this template.

### ShouldCaptrReleaseTime

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the release time should be captured or not.

### ShouldChkDeliveryDate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the delivery date should be checked or not.

### ShouldConsiderLeadTime

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Includes lead time considerations in delivery date calculations.

### ShouldConsiderSaturday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether delivery is allowed on a Saturday or not.

### ShouldConsiderSunday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether delivery is allowed on a Sunday or not.

### ShouldConsidrModReason

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether modification reasons can be entered for modified items or not.

### ShouldCustSlsDocTrxnType

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Allows overriding the transaction type defined in order template with transaction type defined at account level.

### ShouldIncludeInventory

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Ensures only products currently in stock are displayed in the product proposal list.

### SpecialOrderHandling

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines handling rules for special order processing.

Possible values are:

-   `ExclusiveSpecialOrder`
-   `InclusiveSpecialOrder`
-   `No`

### SyncTriggerOption

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Configuration for mobile synchronization behavior.

Possible values are:

-   `Cancel`
-   `No`
-   `Release`
-   `ReleaseCancel`

### TradeDgtSgnSpecSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The trade digital signature specification set associated with the order specification.

This is a relationship field.

**Relationship Name:** TradeDgtSgnSpecSet

**Relationship Type:** Lookup

**Refers To:** TradeDgtSgnSpecSet

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The entry is valid from the start date defined in this field.

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The entry is valid until the end date defined in this field.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[OrderSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[OrderSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
