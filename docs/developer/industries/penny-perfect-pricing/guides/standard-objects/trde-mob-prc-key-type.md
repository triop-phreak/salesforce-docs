---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d439806f099f8c17f0690a616c229a987cd239c197eb1865c6cba3b0896180c6
title: TrdeMobPrcKeyType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects/trde-mob-prc-key-type.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/trde-mob-prc-key-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5c9b9000249418da3bf17a625c5a63c30a3eb8ce370294fd360c1ebe8c79fd4
products:
  - Industry Solutions
---
# TrdeMobPrcKeyType

Represents a Pricing Key Type: a named combination of up to 10 Pricing Key Attributes (Key01–Key10) that together form the lookup key used by a Pricing Search Strategy Step to find matching External Pricing Key Value records during price determination. This object is available in API version 68.0 and later.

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

**Description:** A free-text description of the purpose of this Pricing Key Type.

### DistributionCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the distribution scope this Key Type applies to. Possible values are Account and All.

### ExpressionSetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ExpressionSet used to evaluate this Key Type's matching logic at runtime. This field is a relationship field.

**Relationship Name:** ExpressionSet

**Refers To:** ExpressionSet

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The InternalOrganizationUnit (business unit/org unit) that this Pricing Key Type is scoped to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this Pricing Key Type is active and available for use by a Pricing Search Strategy Step. The default value is false.

### Key01Id – Key10Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Ten parallel lookup slots (Key01Id through Key10Id), each referencing a TrdeMobPrcKeyAttribute that participates in this Key Type's composite lookup key. This field is a relationship field.

**Relationship Name:** Key01 – Key10

**Refers To:** TrdeMobPrcKeyAttribute (each)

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

**Description:** The name of this Pricing Key Type.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The User or Group that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### ReplicationKey

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies which key or hierarchy dimension is used to replicate/partition pricing data for this Key Type. Possible values include AccountActionableList, AccountHierarchy, Customer (Account), Key01–Key10, NoReplicationKey (No Replication Key), Product, and ProductHierarchy (Product Hierarchy).

### ShouldConsidrAcctAndAcctHier

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should consider both the Account and its account hierarchy when matching on this Key Type. The default value is false.

### ShouldConsidrAcctHierOnly

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should consider only the account hierarchy (not the Account itself) when matching on this Key Type. The default value is false.

### ShouldConsidrActionableList

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should consider the account's actionable list when matching on this Key Type. The default value is false.

### ShouldConsidrIntrOrgUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should factor in the Internal Organization Unit when matching on this Key Type. The default value is false.

### ShouldConsidrProdtAndProdtHier

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should consider both the Product and its product hierarchy when matching on this Key Type. The default value is false.

### ShouldConsidrProdtHierOnly

**Type:** date

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether pricing search should consider only the product hierarchy (not the Product itself) when matching on this Key Type. The default value is false.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [TrdeMobPrcKeyTypeChangeEvent](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/change-event.md): Change events are available for the object.
- [TrdeMobPrcKeyTypeFeed](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/feed.md): Feed tracking is available for the object.
- [TrdeMobPrcKeyTypeHistory](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/history.md): History is available for tracked fields of the object.
- [TrdeMobPrcKeyTypeOwnerSharingRule](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [TrdeMobPrcKeyTypeShare](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/associated-objects/share.md): Sharing is available for the object.
