---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efa42018c61c8de73e05962fdbdf35246fc13cad8ba26714410c53903264b53c
title: StagedInviteeEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-stagedinviteeemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedinviteeemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ced9362f5bdce9da386c233ec7e1cb644a7c876b5292968a6e80ae276bef634
products:
  - Salesforce Platform
---
# StagedInviteeEmail

Represents an email address that is included on a calendar event but that doesn’t match an existing user, contact, or lead record.

## Version

Introduced in API version 66.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- This object is available with Einstein Activity Capture when Sync Email as Salesforce Activity is turned on.

## Fields

### Name

- **Type:** email
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The invited email address.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the record owner.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

