---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06a18f11fcf8b3707b4c5acc2555db9738d32bd079e896e323d44ea599573b4
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/associated-objects/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b0767ae8553ceffb4fca3f81767e584c182404a4dca4d03032d417116da7956
products:
  - Marketing
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is a variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. For specific version information, see the standard object documentation.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual`. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### `AccessLevel`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Level of access allowed. Values are:

-   `All` (owner)
-   `Edit` (read/write)
-   `Read` (read only)

### `ParentId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the parent record.

### `RowCause`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Reason that the sharing entry exists.

### `UserOrGroupId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that has been given access to the object.

## Objects That Follow This Model

These objects follow the standard pattern for associated Share objects.

-   [CommunicationChannelTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-communicationchanneltemplate.md)
-   [JournalType](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-journaltype.md)
-   [LoyaltyProgram](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogram.md)
-   [LoyaltyProgramMember](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogrammember.md)
-   [LoyaltyProgramProcess](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramprocess.md)
-   [LoyaltyProgramWidget](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramwidget.md)
-   [OutboundEngmtContentRsrc](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/referral-api-objects-outboundengmtcontentrsrc.md)
-   [OutboundEngagementTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/referral-api-objects-outboundengagementtemplate.md)
-   [Promotion](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-promotion.md)
-   [PromotionTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-promotiontemplate.md)
-   [Referral](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-referral.md)
-   [Voucher](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucher.md)
-   [VoucherDefinition](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucherdefinition.md)

