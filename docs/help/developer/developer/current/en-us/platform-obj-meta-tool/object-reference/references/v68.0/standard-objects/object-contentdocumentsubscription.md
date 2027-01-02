---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4f5b86a99a8f097c02b2850acd425812cfeb230f52437eabdc26c86f756f916
title: ContentDocumentSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentdocumentsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocumentsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4183b45577b6884d6b89a73a0ddf469fdb7f356b8da567e3f36d73952e61fd0
products:
  - Salesforce Platform
---
# ContentDocumentSubscription

Represents a subscription for a user following or commenting on a file in a library.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the file.

This is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### IsCommentSub

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies whether the user made comments on the file.
- **Default value:** false

### IsDocumentSub

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies whether the user follows the file.
- **Default value:** false

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user following or commenting on the file.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

