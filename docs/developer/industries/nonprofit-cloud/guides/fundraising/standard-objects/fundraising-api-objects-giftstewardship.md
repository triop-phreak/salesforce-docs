---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a71a9b8cd81fb626765fb1f3de98692777d3301aa9355f933dce08ed799a3477
title: GiftStewardship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-giftstewardship.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftstewardship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ad279c969fdb443333564237f7d32c37fddbfe30fbb6895926978d50f0f69db
products:
  - Nonprofit
---

# GiftStewardship

Represents stewardship of a gift by a contact or an organization that isn't a donor. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ID of a person, household, or organization involved in the stewardship of the gift.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the contact for the stewardship of the gift.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### DonorPreferences

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The donor's preferences for channels for communicating about the gift.
- **Possible values**:

  - `Annual Giving Summary`
  - `Anonymous Recognition`
  - `Custom Stewardship Plan`
  - `Named Recognition`
  - `Newsletter`
  - `Physical Recognition Item`
  - `Quarterly Impact Report`

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of stewardship activities for the gift.

### GiftAgreementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the agreement associated with the stewardship of the gift.

  This field is a relationship field.

- **Relationship Name**: GiftAgreement
- **Refers To**: GiftAgreement

### GiftId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ID of the gift under stewardship.

  This field is a polymorphic relationship field.

- **Relationship Name**: Gift
- **Refers To**: GiftCommitment, GiftTransaction, PlannedGift

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate isn’t null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the gift stewardship record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object. ID of the creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of stewardship activities for the gift.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The title of the gift stewardship record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftStewardshipChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [GiftStewardshipFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GiftStewardshipHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GiftStewardshipOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [GiftStewardshipShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
