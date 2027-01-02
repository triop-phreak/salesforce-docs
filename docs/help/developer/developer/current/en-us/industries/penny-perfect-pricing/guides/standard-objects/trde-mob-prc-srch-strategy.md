---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6079b7536ffbea968eeadba46a78afe38a2dd11b5d9075c65c29516a75a5d2f
title: TrdeMobPrcSrchStrategy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-srch-strategy.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-srch-strategy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dab2cd2112fd4d3433baee82c57a9c02e465b5c128677fbeee4e6f9c45674834
products:
  - Industry Solutions
---
# TrdeMobPrcSrchStrategy

Represents a Pricing Search Strategy in the Penny Perfect Pricing feature: a named, ordered sequence of Pricing Search Strategy Step records that determines how the pricing engine looks up matching Pricing Specification records at calculation time. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud Penny Perfect Pricing feature enabled.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of the record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A text description of the search strategy.

### ExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related Expression Set, the compiled rules-engine runtime artifact used to evaluate this search strategy. This field is a relationship field.

**Relationship Name:** ExpressionSet

**Refers To:** ExpressionSet

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related internal organization unit that scopes this search strategy. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this search strategy is active and eligible to be used during pricing lookups. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when this record was last referenced (viewed or otherwise touched in a list, related list, and so on).

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when this record was last viewed by a user.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the search strategy.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The User or Group that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### TotalSteps

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The total number of Pricing Search Strategy Step child records associated with this search strategy. This is a calculated, read-only field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcSrchStrategyChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcSrchStrategyFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcSrchStrategyHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcSrchStrategyOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcSrchStrategyShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
