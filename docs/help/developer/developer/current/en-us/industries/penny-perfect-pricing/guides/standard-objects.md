---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7646b1de03dc7061b402bb3b9054eef40b21a96ba37d094276a87c6efe70d4e5
title: Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0b9180f638cb20aa7c5179c5cfcfee51d7c41f013c3bdc6f8447098b0207608
products:
  - Industry Solutions
---
# Standard Objects

Penny Perfect Pricing uses standard and custom objects to store the data that drives advanced (SAP-style) price calculation.

The objects documented in this guide are grouped by whether they're specific to the Penny Perfect Pricing engine or shared with other Salesforce features. For the complete Pricing object domain, including the foundational platform and cross-cloud objects that link to their canonical reference, see the [Data Model](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/data-model.md).

## Pricing-Specific Objects and APIs

The following objects are specific to the Penny Perfect Pricing engine and aren't part of any other Salesforce feature.

- [ExternalPricingKeyValTier](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/external-pricing-key-val-tier.md)
- [ExternalPricingKeyValue](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/external-pricing-key-value.md)
- [TrdeMobPrcCalcSchm](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-calc-schm.md)
- [TrdeMobPrcCalcSchmDter](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-calc-schm-dter.md)
- [TrdeMobPrcCalcSchmStep](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-calc-schm-step.md)
- [TrdeMobPrcKeyAttribute](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-key-attribute.md)
- [TrdeMobPrcKeyType](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-key-type.md)
- [TrdeMobPrcSpec](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-spec.md)
- [TrdeMobPrcSrchStrategy](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-srch-strategy.md)
- [TrdeMobPrcSrchStrtgyStp](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/trde-mob-prc-srch-strtgy-stp.md)

## Other Shared Objects

The following objects are shared with other Salesforce Industries features and have no single canonical external reference; their full documentation is provided below.

- [AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/account-flattened-hierarchy.md)
- [AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/account-internal-org-unit.md)
- [AccountRole](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/account-role.md)
- [InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects/internal-org-unit-user.md)
