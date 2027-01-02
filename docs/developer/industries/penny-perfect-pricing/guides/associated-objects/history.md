---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a1491515b5f58b6bcafe64754db6f4384a74b0a11f9d61cc29bd5fda0ca6e1d
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/associated-objects/history.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba41c164dcf73fa431a65b7570556da8bbb4a2818b6cec8f627e9eca77c6719a
products:
  - Industry Solutions
---
# *StandardObjectName*History

StandardObjectNameHistory is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses StandardObjectNameHistory syntax. For example, AccountHistory represents the history of changes to the values of an account record's fields. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### StandardObjectNameId

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** ID of the standard object.

### DataType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Data type of the field that was changed.

### Field

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Name of the field that was changed.

### NewValue

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** New value of the field that was changed.

### OldValue

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** Old value of the field that was changed.

## Objects That Support Field History

History is available for tracked fields of the following objects:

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
