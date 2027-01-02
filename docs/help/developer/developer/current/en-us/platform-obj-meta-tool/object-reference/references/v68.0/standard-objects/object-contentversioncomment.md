---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43abf1abb50241bb9bbaddcd81e63d14d0d21d7251c5b140efa2a18b97a6be7f
title: ContentVersionComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentversioncomment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversioncomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53af9cd3f953e4b9b986124f916fc28eb233240264d82a1f05e3a07b3996b7e5
products:
  - Salesforce Platform
---
# ContentVersionComment

Represents a comment on a version of a file.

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

### ContentVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the version of the file.

This is a relationship field.
- **Relationship name:** ContentVersion
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### UserComment

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** ID of the user who commented on the file.

