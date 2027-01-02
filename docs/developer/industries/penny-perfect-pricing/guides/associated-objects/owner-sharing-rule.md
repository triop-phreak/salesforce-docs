---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6f8a0f943a9d10006634ca6f14311bbee6ac743624fb99a77f663364b36bbd
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/associated-objects/owner-sharing-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/owner-sharing-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0d17cb5e0a47234d747d0ae9738aafe500c79428e42ca0fd71da531d8876d66
products:
  - Industry Solutions
---
# *StandardObjectName*OwnerSharingRule

StandardObjectNameOwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses StandardObjectNameOwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. For specific version information, see the standard object documentation.

**note:** To enable access to this object for your org, contact Salesforce customer support. However, we recommend that you instead use Metadata API to programmatically update owner sharing rules because it triggers automatic sharing rule recalculation. The SharingRules Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Determines the level of access users have to records. Values are:

- `Read` (read only)
- `Edit` (read/write)

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.

### GroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that you are granting access to.

## Objects That Support Owner Sharing Rules

Sharing rules are available for the following objects:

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
