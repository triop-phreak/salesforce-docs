---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af7b06b7ecbc2e7ea2b3a53a1d15939e011a633851f391d1b3c98ce7569a13a5
title: AssetActionSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetactionsource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetactionsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccfd4ea81ecd7ce06ad8c604fa945a99fbe424f13cd5820068e581f2bbf8b11d
products:
  - Salesforce Platform
---

# AssetActionSource

Represents an optional way to record what transactions caused changes to lifecycle-managed assets. Use it to trace financial and other information about asset actions. This object supports Salesforce order products and work order line items, and transaction IDs from other systems. The fields can’t be edited.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- To use Customer Asset Lifecycle Management APIs, you must have the Access Customer Asset Lifecycle Management APIs permission and Read access to the Asset, Asset Action, Asset Action Source, and Asset State Period objects.

## Fields

### ActualTax

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The region-specific tax amount determined at time of the order.

This field is not used for price and tax calculations.

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** An adjustment to the product amount, such as a discount.

### AssetActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The related asset action, that is, the change caused by an asset action source transaction.

This field is a relationship field.
- **Relationship name:** AssetAction
- **Relationship type:** masterdetail
- **Refers to:** [AssetAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetaction.html)

### AssetActionSourceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the asset action source. Label is **Name**.

### BillingReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The ID of the OrderItem or OrderItemDetail record that this AssetActionSource record is created for.

### BillingTerm

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The number of billing frequency units to combine into a billing period item.
- **Default value:** 1

### Discount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The discount, expressed as a percentage, that's applied to the asset.

### DiscountAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The discount, expressed as currency, that's applied to the asset.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The end date of the service or change.

### EstimatedTax

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The estimate of the region-specific tax amount made at time of the transaction.

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of an asset action source transaction originating in a system outside of Salesforce.

### ExternalReferenceDataSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A system outside of Salesforce that contains asset action source transactions.

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the legal entity record associated with the asset action source transaction.

This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### ListPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** List price for the order product. Value is inherited from the associated PriceBookEntry upon order product creation.

### NetUnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The final adjusted unit price, inclusive of all adjustments, but exclusive of tax. The unit price after all price adjustments are applied.

### ObligatedAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** When a line amount is prorated, this amount shows the service amount that’s been consumed.

### OriginalLineNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The number of the original order item detail line. Salesforce uses this information to create a record to amend, renew, or cancel an order.

### PeriodBoundary

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Boundary delimiters for periods. It determines when a period starts and/or ends.
- **Possible values:**
  - **AlignToCalendar** — AlignToCalendar
  - **Anniversary** — Anniversary
  - **DayOfPeriod** — DayOfPeriod
  - **LastDayOfPeriod** — LastDayOfPeriod

### PeriodBoundaryDay

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The number specifying the day number when Period Boundary is a specific day in a week/month/year. It only applies when PeriodBoundary is set to "day of period.”

### PeriodBoundaryStartMonth

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Field is populated based on input in the StartDate, PeriodBoundary, and PeriodBoundaryDay when BillingFrequency2 is Annual or by manual user entry. Possible values are:

1-January

2-February

3-March

4-April

5-May

6-June

7-July

8-August

9-September

10-October

11-November

12-December

### PricebookEntryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** PricebookEntry is used as a lookup for price information in order to pre-populate OrderItem's ListPrice and UnitPrice.
- **Relationship name:** PricebookEntry
- **Relationship type:** relationship
- **Refers to:** [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html)

### PricingTermCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Number of pricing terms is this subscription product.

### ProductAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The product amount after the asset action source transaction.

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Specifies the product selling model type. Foreignkey to ProductSellingModel entity.
- **Relationship name:** ProductSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### ProrationPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The ID of the ProrationPolicy used for pricing.
- **Relationship name:** ProrationPolicy
- **Relationship type:** relationship
- **Refers to:** [ProrationPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prorationpolicy.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The product quantity or the change in product quantity after the asset action source transaction.

### ReferenceEntityItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of an asset action source transaction originating in Salesforce. The transaction can be an order product or a work order line item.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceEntityItem
- **Relationship type:** polymorphic
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), OrderItemDetail, [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### SegmentIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the ramp segment associated with the asset action source transaction.

The maximum supported length is 255 characters from API version 67.0 and later.

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The start date of the service or change.

### Subtotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of the product amount and the adjustment amount.

This field is a calculated field.

### TaxTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Lookup to Tax Treatment entity. It's used to calculate tax.
- **Relationship name:** TaxTreatment
- **Relationship type:** relationship
- **Refers to:** [TaxTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxtreatment.html)

### TotalLineAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The price of the line before any price adjustments were applied. SalesTransactionItem: ProratedStartingTotal / StartingPriceTotal. Note: TotalPrice is computed using the UnitPrice, which includes discounts (price adjustments), while TotalLineAmount doesn’t include price adjustments.

### TotalPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Calculated by the pricing engine for ARC. Summation of TotalAdjustmentAmount plus TotalLineAmount for this item.

### TransactionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date of a source transaction, such as an order date.

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The unit price of the item before any discounts or tax calculation.

