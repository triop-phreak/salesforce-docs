---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65684399485ff064a9dd9ec078624422a8e2979a447c0427f73e3f83c2c69d59
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/standard-objects/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc4e3a4aa8cefde0c7c1296d85f92bf00b03ac73b8cf3fd2f7425e3825d9c9db
products:
  - Loyalty Management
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

### StandardObjectNameId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the standard object.

### DataType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Data type of the field that was changed.

### Field

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Name of the field that was changed.

### NewValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: New value of the field that was changed.

### OldValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: Old value of the field that was changed.

## Objects That Support History

These objects have associated history objects.

- BusinessLimitPendingTrxn
- BusinessLimitSpecification
- BusinessLimitTracker
- DigitalPass
- DigitalPassTemplate
- DigitalPassTmplParameter
- GameDefinition
- GameParticipant
- GameParticipantReward
- GameReward
- JournalSubType
- JournalType
- LoyaltyMemberTier
- LoyaltyMembershipLifecycle
- LoyaltyPgmEngmtAttrProm
- LoyaltyPgmEngmtAttribute
- LoyaltyPgmGroupMbrRlnsp
- LoyaltyPgmMbrLinkedPtnr
- LoyaltyPgmPartnerCurrency
- LoyaltyPgmPartnerPromotion
- LoyaltyPgmPtnrPrepaidPack
- LoyaltyProgram
- LoyaltyProgramBadge
- LoyaltyProgramMbrPromotion
- LoyaltyProgramMember
- LoyaltyProgramMemberBadge
- LoyaltyProgramMemberCase
- LoyaltyProgramProcess
- LoyaltyTier
- MemberBenefit
- Promotion
- PromotionChannel
- PromotionLimit
- PromotionLimitUsage
- PromotionLoyaltyPtnrProdt
- PromotionMarketSegment
- PromotionPartyUsage
- PromotionProduct
- PromotionProductCategory
- VoucherDefinition
