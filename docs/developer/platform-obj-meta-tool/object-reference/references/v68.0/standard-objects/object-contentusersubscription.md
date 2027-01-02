---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8b6a5c8da1dc38632baf6853148b597cab1ea8a25657252f307f222915ac77f
title: ContentUserSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentusersubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentusersubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bd7c2b41f7270ecb6f948664a813e2d80bbea4dd20c4dbc8e20fafe8a0be1c5
products:
  - Salesforce Platform
---
# ContentUserSubscription

Represents a subscription for a user following another user.

## Version

Introduced in API version 42.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### SubscribedToUserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user who is followed by another user.

This is a relationship field.
- **Relationship name:** SubscribedToUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SubscriberUserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user who follows another user.

This is a relationship field.
- **Relationship name:** SubscriberUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

