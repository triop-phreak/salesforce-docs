---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e58d4a6f4307190fa2bd4fb8d9ce6af7d4e108005f7b315d0e1ee45a78ac724
title: ContentWorkspaceSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentworkspacesubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspacesubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65ea14977f3c82f1b18a970f7070d6a20a462d095e92b6a26d1e47105d807c34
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

