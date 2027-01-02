---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffbfd07d57a803da6e9c4908925fd171538cc21462ca9c7fdc39305e1d2a9ae0
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-associated-objects-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 733620cdb23c4fc6217ac32273c2dfa6eeee89feb0c1b6cb295b78c9db4ae1a9
products:
  - Marketing
---

# *StandardObjectName*OwnerSharingRule

*StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses *StandardObjectName*OwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. The available associated owner sharing rule objects are listed at the end of this topic. For specific version information, see the standard object documentation.

**note:** To enable access to this object, contact Salesforce customer support. But we recommend that you use Metadata API to programmatically update owner sharing rules instead because it triggers automatic sharing rule recalculation. The [SharingRules](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm) Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### `AccessLevel`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Determines the level of access users have to records. Values are:

-   `Read` (read only)
-   `Edit` (read/write)

### `Description`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the sharing rule. Maximum length is 1,000 characters.

### `DeveloperName`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package, and the changes are reflected in a subscriber’s organization.

**note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance can slow while Salesforce generates one for each record.

### `GroupId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### `Name`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### `UserOrGroupId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that you're granting access to.

## Objects That Support Sharing Rule

These objects have associated OwnerSharingRule objects.

-   [JournalType](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-journaltype.md)
-   [LoyaltyProgram](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogram.md)
-   [LoyaltyProgramMember](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogrammember.md)
-   [LoyaltyProgramProcess](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramprocess.md)
-   [Promotion](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-promotion.md)
-   [Referral](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-referral.md)
-   [Voucher](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucher.md)
-   [VoucherDefinition](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucherdefinition.md)

