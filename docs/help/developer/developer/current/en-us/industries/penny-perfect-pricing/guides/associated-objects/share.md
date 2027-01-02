---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13be19c4f2a807c35ea363741a0e51c7618404ac7b0f14a52ba961b99caeb313
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/associated-objects/share.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b414524c2b2cf5431dbe518400e0055a688ae175502824edfd5abdc9e0d2716
products:
  - Industry Solutions
---
# *StandardObjectName*Share

StandardObjectNameShare is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses StandardObjectNameShare syntax. For example, AccountBrandShare is a sharing entry on an account brand. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The level of access allowed. Values are:

- `All` (owner)
- `Edit` (read/write)
- `Read` (read only)

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the parent record.

### RowCause

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Reason that the sharing entry exists.

### UserOrGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that has been given access to the object.

## Objects That Support Sharing

Sharing is available for the following objects:

- [AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/account-flattened-hierarchy.md)
- [AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/account-internal-org-unit.md)
- [AccountRole](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/account-role.md)
- [ExternalPricingKeyValTier](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/external-pricing-key-val-tier.md)
- [ExternalPricingKeyValue](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/external-pricing-key-value.md)
- [InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/internal-org-unit-user.md)
- [TrdeMobPrcCalcSchm](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-calc-schm.md)
- [TrdeMobPrcCalcSchmDter](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-calc-schm-dter.md)
- [TrdeMobPrcCalcSchmStep](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-calc-schm-step.md)
- [TrdeMobPrcKeyAttribute](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-key-attribute.md)
- [TrdeMobPrcKeyType](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-key-type.md)
- [TrdeMobPrcSpec](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-spec.md)
- [TrdeMobPrcSrchStrategy](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-srch-strategy.md)
- [TrdeMobPrcSrchStrtgyStp](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/standard-objects/trde-mob-prc-srch-strtgy-stp.md)
