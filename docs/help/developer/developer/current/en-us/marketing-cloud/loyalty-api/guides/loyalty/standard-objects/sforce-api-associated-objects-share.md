---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1e7c7cb8773f8ebbe6f9d05daf5e0cd872b8998805d9b3c114983a0c6c0cc4
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/standard-objects/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 673abaac4fe0311bdada41e77e6c6e8751a41501f2a7b4baf121eb333faeef98
products:
  - Loyalty Management
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. For specific version information, see the standard object documentation.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual`. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed. Values are:

- `All` (owner)
- `Edit` (read/write)
- `Read` (read only)

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.

## Objects That Support Sharing

These objects have associated share objects.

- BenefitType
- BusinessLimitPendingTrxn
- BusinessLimitSpecification
- BusinessLimitTracker
- DigitalPass
- DigitalPassTemplate
- GameDefinition
- GameParticipant
- JournalType
- LoyaltyLedgerTraceability
- LoyaltyProgram
- LoyaltyProgramMember
- LoyaltyProgramMemberCase
- LoyaltyProgramMemberMerge
- LoyaltyProgramProcess
- LoyaltyProgramWidget
- Promotion
- PromotionExecEvalGrpItem
- VoucherDefinition
