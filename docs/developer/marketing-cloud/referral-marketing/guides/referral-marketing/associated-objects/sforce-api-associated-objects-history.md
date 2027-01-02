---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b52ff8985e11d6a3f6add6907e3194a4b2cb5328c4a49a2c7b5373ed13669b11
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/associated-objects/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 316dc6ee461cd6c386e3a95734745fa3bb2c900356c393d519fae4e1d189388f
products:
  - Marketing
---

# *StandardObjectName*History

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

You can also enable `delete()` in API version 42.0 and later. See [Enable delete of Field History and Field History Archive](https://help.salesforce.com/articleView?id=000321814&type=1&mode=1).

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### `StandardObjectNameId`

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** ID of the standard object.

### `DataType`

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Data type of the field that was changed.

### `Field`

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Name of the field that was changed.

### `NewValue`

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** New value of the field that was changed.

### `OldValue`

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** Old value of the field that was changed.

## Objects That Follow This Model

These objects follow the standard pattern for associated History objects.

-   [JournalSubType](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-journalsubtype.md)
-   [JournalType](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-journaltype.md)
-   [LoyaltyPgmEngmtAttribute](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltypgmengmtattribute.md)
-   [LoyaltyPgmMbrAttributeValHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltypgmmbrattributeval.md)
-   [LoyaltyProgram](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogram.md)
-   [LoyaltyProgramMbrPromotion](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogrammbrpromotion.md)
-   [LoyaltyProgramMember](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogrammember.md)
-   [LoyaltyProgramProcess](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramprocess.md)
-   [LoyaltyProgramProcessRule](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramprocessrule.md)
-   [Promotion](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-promotion.md)
-   [PromotionMarketSegment](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-promotionmarketsegment.md)
-   [Referral](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-referral.md)
-   [Voucher](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucher.md)
-   [VoucherDefinition](https://developer.salesforce.com/docs/marketing/referral-marketing/standard-objects/sforce-api-objects-voucherdefinition.md)

