---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bf16c25d41e3aa15aafe17b5c73db1dc2232893d5ca98d99267ae41dbfd0b95
title: ContentVersionRating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentversionrating.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversionrating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9613696f3f8f352ce0f38a3a488915cc832f66ec3ad6447ad44dd2bd882ac5a2
products:
  - Salesforce Platform
---

# ContentVersionRating

Represents a rating on a version of a file.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### ContentVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the version of the file.

This is a relationship field.
- **Relationship name:** ContentVersion
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### Rating

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Rating of the file.

### UserComment

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Comment made by the user who rated the file.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user who rated the file.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

