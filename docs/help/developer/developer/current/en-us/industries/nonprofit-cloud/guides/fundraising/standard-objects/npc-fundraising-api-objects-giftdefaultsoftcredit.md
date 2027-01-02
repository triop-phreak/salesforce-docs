---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f124ef406911450c271e521ea4419507e665814c40c91915720de68187ef3cab
title: GiftDefaultSoftCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-giftdefaultsoftcredit.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftdefaultsoftcredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22d50f1040174d831f0bfc1f5990600af33df35fcb822401a274bbfde139370c
products:
  - Nonprofit
---

# GiftDefaultSoftCredit

Represents the default allocation for soft credits on gift commitment transactions that are created by a recurrence engine and credited to constituents who influenced the commitment. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The unique, auto-numbered name of the gift default soft credit.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent opportunity, or gift commitment record that's related to this default soft credit.

  This field is a polymorphic relationship field.

- **Relationship Name**: ParentRecord
- **Refers To**: GiftCommitment, Opportunity

### PartialAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of the gift transaction that's allocated as a soft credit to the specified recipient.

### PartialPercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of the gift transaction that's allocated as a soft credit to the specified recipient.

### RecipientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The person or organization account that's associated with the soft credit.

  This field is a relationship field.

- **Relationship Name**: Recipient
- **Refers To**: Account

### Role

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The soft credit role of the account or contact.
- **Default value**: `Soft Credit`
- **Possible values**:

  - `Honoree`
  - `Household Member`
  - `Influencer`
  - `Matched Donor`
  - `Other`
  - `Soft Credit`
  - `Solicitor`
  - `Third Party Donor`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftDefaultSoftCreditChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm) (API Version 64.0)

  - : Change events are available for the object.

- [GiftDefaultSoftCreditFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm) (API Version 64.0)

  - : Feed tracking is available for the object.

- [GiftDefaultSoftCreditHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GiftDefaultSoftCreditOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [GiftDefaultSoftCreditShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
