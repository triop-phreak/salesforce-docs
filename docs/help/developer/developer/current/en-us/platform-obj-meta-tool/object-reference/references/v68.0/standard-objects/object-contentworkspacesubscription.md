---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba7bc5e9eef66cf8bc4d8101fe28d82818c10d129a40f72c7a0228179e14499
title: ContentWorkspaceSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentworkspacesubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspacesubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d15918f5531924be81d9d2cddc76460f769f212aafbc8c6813cd891a628ce42
products:
  - Salesforce Platform
---
# ContentWorkspaceSubscription

Represents a subscription for a user following a library.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### ContentWorkspaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the library.

This is a relationship field.
- **Relationship name:** ContentWorkspace
- **Relationship type:** relationship
- **Refers to:** [ContentWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspace.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user following the library.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

