---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f03594441eaeb2da9d460865660c1819ae1bddd199318b357c6c4f689a0a63a
title: ContentVersionRating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentversionrating.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversionrating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb26a24ec9ac9b2024f3785e3279be4ebf871d3f8c84246264c95d1b1b1dd3da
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

