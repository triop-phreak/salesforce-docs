---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cc8bf85ed33f5f03cdd67c2f90dac0b67720bc56b5bd86828acec97a18d30d1
title: ContentUserSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentusersubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentusersubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03786cbe3887d52283b77751818e054bc36b8936cdd97624dcce25978b47217b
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

