---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd762fae37c0519ce910e69827b03f0c9d7aa2290a418d8d3cb74db864eef778
title: TrdeMobPrcCalcSchmStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-calc-schm-step.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-calc-schm-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f88b08beca39a329ff968b2f7986e459070028969b3ce97ffb776e951aed898f
products:
  - Industry Solutions
---
# TrdeMobPrcCalcSchmStep

Represents a Pricing Calculation Schema Step: a single ordered step within a Pricing Calculation Schema's calculation sequence, defining how a specific pricing condition (via its linked Pricing Specification) is evaluated and applied, including accrual, printable, and statistical step behavior. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud Penny Perfect Pricing feature enabled.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### ExecutionSequence

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The order in which this step executes relative to the other steps within its parent Pricing Calculation Schema.

### ExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ExpressionSet that implements this step's calculation logic at runtime. This field is a relationship field.

**Relationship Name:** ExpressionSet

**Refers To:** ExpressionSet

### InterimCalculationValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies which prior step's result (carry-over or copy) this step uses as an interim value in its calculation. Possible values are: CarryOver(1) through CarryOver(6), and Copy1 through Copy6.

### IsAccrualStep

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this step accrues a value (for example, for rebate or bonus accrual) rather than directly adjusting price. The default value is false.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this step is active and included when the parent schema is executed. The default value is false.

### IsMatchingPriceFound

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this step is marked as mandatory (that is, a matching price condition record must be found for the schema's calculation to be considered complete). The default value is false.

### IsPrintableStep

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this step's result is print-relevant (that is, shown on customer-facing output such as quotes or invoices). The default value is false.

### IsStatisticalStep

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this step is for statistical/reporting purposes only and does not affect the final calculated price. The default value is false.

### ItemPricingGroup

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** The order-line item categories this step applies pricing to. Possible values are Delivery, Free Item, Return, and Return Resale.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when this record was last referenced (viewed indirectly, for example via a lookup) by a user.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when this record was last directly viewed by a user.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of this Pricing Calculation Schema Step.

### OrderProductRuleScope

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines which order products this step's rule scope applies to. Possible values are AccordingToPriceImpact (According to Price Impact), AllItems (All Items), DeliveryExclFreeItems (Delivery, Excludes Free Items), DeliveryInclFreeItems (Delivery, Includes Free Items), and ReturnsOnly (Returns Only).

### StepReference

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A reference code or label identifying this step, often used for cross-referencing in calculation formulas or interim value lookups (for example, by CarryOver/Copy references).

### TargetCondition

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The pricing receipt/value basis this step's calculation reads from. Possible values are BasePriceReceipt, GrossTotalValueReceipt, GrossValueReceipt, MerchandiseValueReceipt, PriceReceipt, TotalValueReceipt, and ValueReceipt.

### TargetResult

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The pricing receipt/value basis this step's calculation writes its result to. Possible values are BasePriceReceipt, GrossTotalValueReceipt, GrossValueReceipt, MerchandiseValueReceipt, PriceReceipt, TotalValueReceipt, and ValueReceipt.

### TradeMobPrcCalcSchmId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The parent Pricing Calculation Schema that this step belongs to. This field is a relationship field. It's the master in a master-detail relationship.

**Relationship Name:** TradeMobPrcCalcSchm

**Refers To:** TrdeMobPrcCalcSchm

### TrdeMobPrcSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Pricing Specification (Pricing Condition Template) this step evaluates. This field is a relationship field.

**Relationship Name:** TrdeMobPrcSpec

**Refers To:** TrdeMobPrcSpec

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcCalcSchmStepChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcCalcSchmStepFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcCalcSchmStepHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcCalcSchmStepOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcCalcSchmStepShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
