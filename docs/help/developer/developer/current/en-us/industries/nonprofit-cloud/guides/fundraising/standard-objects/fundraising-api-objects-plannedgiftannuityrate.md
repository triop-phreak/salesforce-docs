---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 215db4cbd77c9f6ddad3fe8d2871377d3a05902e4e394858ef3868a36cb033bf
title: PlannedGiftAnnuityRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-plannedgiftannuityrate.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-plannedgiftannuityrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a9a2831cd19a06d702d3e028814251b8b759a0278e9806766a618100ec33bed
products:
  - Nonprofit
---

# PlannedGiftAnnuityRate

The rate used to calculate payments for a charitable gift annuity. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### EffectiveDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the annuity rate becomes effective.

### GiftType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The gift type associated with the gift annuity. Determines the payout rate for the gift.
- **Possible values**:

  - `Bequest`
  - `Charitable Gift Annuity`
  - `Charitable Lead Annuity Trust`
  - `Charitable Remainder Annuity Trust`
  - `Charitable Remainder Trust`
  - `Deferred Gift Annuity`
  - `Donor Advised Fund`
  - `Life Insurance`
  - `Other Planned Gift`
  - `Personal Property`
  - `Pooled Income Fund`
  - `Real Estate`
  - `Securities`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### MaturityDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the annuity payments end.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the gift annuity rate record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PlannedGiftId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The planned gift associated with the gift annuity rate.

  This field is a relationship field.

- **Relationship Name**: PlannedGift
- **Refers To**: PlannedGift

### Rate

- **Type**: percent
- **Properties**: Create, Filter, Sort, Update
- **Description**: The annuity rate used to calculate payments to the donor or beneficiary.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date when the annuity payments begin.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PlannedGiftAnnuityRateChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PlannedGiftAnnuityRateFeed](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PlannedGiftAnnuityRateHistory](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PlannedGiftAnnuityRateOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PlannedGiftAnnuityRateShare](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
