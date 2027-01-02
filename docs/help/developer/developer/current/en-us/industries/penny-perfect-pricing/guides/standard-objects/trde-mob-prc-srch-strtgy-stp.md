---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f69f22a781fbbbfb227960d16c347d6643f37f1d5828e334e50f8fa85679c22e
title: TrdeMobPrcSrchStrtgyStp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-srch-strtgy-stp.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-srch-strtgy-stp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 491096c115c33ec4bb9171e742996ab7e388bd93c7fdfc48136e3303d02ce27b
products:
  - Industry Solutions
---
# TrdeMobPrcSrchStrtgyStp

Represents a Pricing Search Strategy Step in the Penny Perfect Pricing feature: a single ordered step within a Pricing Search Strategy, specifying a Pricing Key Type and the account/product hierarchy levels to match against when the pricing engine searches for applicable Pricing Specification records. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud Penny Perfect Pricing feature enabled.

## Fields

### AccountHierarchyLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The account hierarchy level this step matches against. Possible values are All, Level1–Level7, and No.

### AccountRoleType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The account role type this step matches against. Possible values are BillingAccount, DeliveryRecipient, OrderingAccount, and Payer.

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of the record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### ExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related Expression Set, the compiled rules-engine runtime artifact used to evaluate this step. This field is a relationship field.

**Relationship Name:** ExpressionSet

**Refers To:** ExpressionSet

### IsExclusive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a match on this step excludes evaluation of subsequent steps in the search strategy. The default value is false.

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

**Description:** The name of the search strategy step.

### ProductHierarchyLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The product hierarchy level this step matches against. Possible values are All, Level1–Level5, and No.

### SearchSequence

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The order in which this step is evaluated relative to other steps in the parent search strategy.

### TrdeMobPrcKeyTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related Pricing Key Type that this step searches on. This field is a relationship field.

**Relationship Name:** TrdeMobPrcKeyType

**Refers To:** TrdeMobPrcKeyType

### TrdeMobPrcSrchStrategyId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The parent Pricing Search Strategy. This field is a relationship field. It's the master in a master-detail relationship.

**Relationship Name:** TrdeMobPrcSrchStrategy

**Refers To:** TrdeMobPrcSrchStrategy

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcSrchStrtgyStpChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcSrchStrtgyStpFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcSrchStrtgyStpHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcSrchStrtgyStpOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcSrchStrtgyStpShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
