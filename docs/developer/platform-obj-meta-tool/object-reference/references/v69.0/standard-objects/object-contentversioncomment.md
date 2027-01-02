---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c69557e236f5fe26aca753832077a87894939efeda5c1452244ec1a5f88f27d2
title: ContentVersionComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentversioncomment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversioncomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e1720bb84d9c130b26f9d8c655b0b21d01071ef979e01dd18dd267fd6790e97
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

