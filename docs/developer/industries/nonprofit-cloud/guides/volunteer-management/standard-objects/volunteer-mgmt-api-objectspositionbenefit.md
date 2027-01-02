---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49ed82812bf88324ff59aa98de32318522cb1eb0550dbb2100455d9a895fd4c5
title: PositionBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objectspositionbenefit.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objectspositionbenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92bc1e5824c7806d97525c74c14aa8f4c2cfd756f7cd4174ea1cf8d495357657
products:
  - Nonprofit
---

# PositionBenefit

Represents how a position and benefit are related. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### BenefitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The lookup to the related job benefit.

  This field is a relationship field.

- **Relationship Name**: Benefit
- **Refers To**: Benefit

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the position benefit.

### PositionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The job position that receives the benefit.

  This field is a relationship field.

- **Relationship Name**: Position
- **Relationship Type**: Master-detail
- **Refers To**: Position (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as Position Benefit. Otherwise, they're available in the specified API version and later.

- [PositionBenefitChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PositionBenefitFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PositionBenefitHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PositionBenefitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PositionBenefitShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
