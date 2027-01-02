---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95303731a1ee8b6fca63f0c2f81eb66d2ddbfbf9ecf1eef378a789faff9ee335
title: StandardObjectNameChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/associated-objects/change-event.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/change-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f61f007a797d010937aa088d6aeb12247b0390efc20c8b3c5937b29fea37acd6
products:
  - Industry Solutions
---
# *StandardObjectName*ChangeEvent

A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn't a Salesforce object—it doesn't support CRUD operations or queries. It's included in the object reference so you can discover which Salesforce objects support change events.

The object name is variable and uses StandardObjectNameChangeEvent syntax. For example, AccountChangeEvent represents change events for an account record. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`

## Special Access Rules

- All objects may not be available in your org. Some objects require specific feature settings and permissions to be enabled.
- For more special access rules, if any, see the documentation for the standard object. For example, for AccountChangeEvent, see the special access rules for Account.

## Objects That Support Change Events

Change events are available for the following objects:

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
