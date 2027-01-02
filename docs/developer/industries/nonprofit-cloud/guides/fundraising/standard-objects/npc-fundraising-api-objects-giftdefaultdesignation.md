---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a81f3f007293c0bb81c40ee638788b591df7889df337dbecb1201fcbd8b772df
title: GiftDefaultDesignation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-giftdefaultdesignation.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftdefaultdesignation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59b63aa3b17556943ffefc51fe877317ad7f815525ff59a3b025111b218676d0
products:
  - Nonprofit
---

# GiftDefaultDesignation

Represents the default designation for gifts that originate from an opportunity, campaign, or commitment. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### AllocatedPercentage

- **Type**: percent
- **Properties**: Create, Filter, Sort, Update
- **Description**: The percentage of the gift that's allocated to this designation.

### GiftDesignationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The gift designation associated with this gift default designation.

  A value is always required in this field to save the record.

  This field is a relationship field.

- **Relationship Name**: GiftDesignation
- **Relationship Type**: Lookup
- **Refers To**: GiftDesignation

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-numbered name that uniquely identifies this gift default designation.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object. ID of the creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, True, Sort, Update
- **Description**: The parent record of this gift default designation.

  A value is always required in this field to save the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: ParentRecord
- **Relationship Type**: Lookup
- **Refers To**: Campaign, GiftCommitment, Opportunity

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftDefaultDesignationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm) (API Version 64.0)

  - : Change events are available for the object.

- [GiftDefaultDesignationFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GiftDefaultDesignationHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GiftDefaultDesignationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm) (API Version 64.0)

  - : Sharing rules are available for the object.

- [GiftDefaultDesignationShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
