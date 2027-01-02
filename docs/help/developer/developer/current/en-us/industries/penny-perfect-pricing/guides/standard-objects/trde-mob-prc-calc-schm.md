---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b30289d541cd453df7ba489e2278ac0380d2d5242cf30f8b8d08bb73fc8b5400
title: TrdeMobPrcCalcSchm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-calc-schm.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-calc-schm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8b760f16004bb32b53c03cbafc8d44fbea5a6fc2df60869754ed4927031db65
products:
  - Industry Solutions
---
# TrdeMobPrcCalcSchm

Represents a Pricing Calculation Schema: the top-level record in the Penny Perfect Pricing engine that defines the ordered set of calculation steps (surfaced via TrdeMobPrcCalcSchmStep) used to compute prices for orders or contracts within a given internal organization unit. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud Penny Perfect Pricing feature enabled.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A free-text description of the purpose or scope of this Pricing Calculation Schema.

### ExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The underlying rules-engine ExpressionSet that implements this schema's calculation logic at runtime. This field is a relationship field.

**Relationship Name:** ExpressionSet

**Refers To:** ExpressionSet

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The InternalOrganizationUnit (business unit/org unit) that this Pricing Calculation Schema is scoped to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this Pricing Calculation Schema is active and eligible to be used during price calculation. The default value is false.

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

**Description:** The name of this Pricing Calculation Schema.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The User or Group that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcCalcSchmChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcCalcSchmFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcCalcSchmHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcCalcSchmOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcCalcSchmShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
