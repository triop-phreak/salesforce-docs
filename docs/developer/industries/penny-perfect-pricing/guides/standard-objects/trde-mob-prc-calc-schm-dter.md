---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f1f0f66ca077d6b315ebc8029a607a9c0a78f9812f6a346d951f7a114909ef7
title: TrdeMobPrcCalcSchmDter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-calc-schm-dter.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-calc-schm-dter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dadfcb8f16912c1d86d18ca3161291528e3f03f20ebb247c837c1e508b6b2269
products:
  - Industry Solutions
---
# TrdeMobPrcCalcSchmDter

Represents a Pricing Calculation Schema Determination: a rule that determines which Pricing Calculation Schema and Pricing Specification apply for a given combination of account price type and order pricing type within an internal organization unit. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud Penny Perfect Pricing feature enabled.

## Fields

### AccountPriceType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of account pricing this determination rule applies to. Possible values are SampleOrDonation (Sample or Donation), Standard, and StandardIncludingSalesTax (Standard Including Sales Tax).

### CalcSchmExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ExpressionSet used to evaluate this Calculation Schema Determination's matching logic. This field is a relationship field.

**Relationship Name:** CalcSchmExpressionSet

**Refers To:** ExpressionSet

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The InternalOrganizationUnit (business unit/org unit) that this determination rule is scoped to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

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

**Description:** The name of this Pricing Calculation Schema Determination record.

### OrderPricingType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of order pricing this determination rule applies to. Possible values are Contract, Donate, FreeOfCharge—Free of Charge, Refusal, Return, Sample, and Standard.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The User or Group that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### ProcedurePlanDefinition

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifies the procedure plan definition associated with this determination rule, used to drive downstream calculation procedure selection.

### TrdeMobPrcCalcSchmId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Pricing Calculation Schema that this determination rule resolves to when its matching conditions are met. This field is a relationship field.

**Relationship Name:** TrdeMobPrcCalcSchm

**Refers To:** TrdeMobPrcCalcSchm

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcCalcSchmDterChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcCalcSchmDterFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcCalcSchmDterHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcCalcSchmDterOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcCalcSchmDterShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
