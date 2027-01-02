---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff8cba80db2e05b57d0b5e1c81261a27e26a0a5e8aac3ea0ef12fe43a79a1ee
title: CampaignShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaignshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0be8a4fa0f5d8d056f28cf0cb9b738ae5af3a8563100d37864e36cffa13c501f
products:
  - Salesforce Platform
---

# CampaignShare

Represents a sharing entry on a Campaign.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 11.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Campaign object can access this object.

## Fields

### CampaignAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the Campaign. This field must be set to an access level that is higher than the organization’s default access level for Campaign.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Campaign associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values:
- **Possible values:**
  - **Rule** — Rule — The User or Group has access via a Campaign sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via a Campaign guest user sharing rule.
  - **Manual** — Manual — The User or Group has access because a User with “`All`” access manually shared the Campaign with them.
  - **Owner** — Owner — The User is the owner of the Campaign.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the Campaign via an account relationship data sharing rule.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Campaign. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit Campaign records owned by other users.

