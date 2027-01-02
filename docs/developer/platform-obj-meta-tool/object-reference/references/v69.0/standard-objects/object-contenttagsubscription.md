---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 064fb9e8d8a6dea54e6e3fd7d2b121418e8b1ee1a14793570e0d0d76962f3fb2
title: ContentTagSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contenttagsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttagsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f43a1854279365a73d2c8e9670b01e2788dffeb6b080818b6ffba144578c227e
products:
  - Salesforce Platform
---

# ContentTagSubscription

Represents a subscription for a user following a tag on a file.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### ContentTagNameId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ContentTagName
- **Relationship type:** relationship
- **Refers to:** ContentTagName

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user following the tag on the file.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

