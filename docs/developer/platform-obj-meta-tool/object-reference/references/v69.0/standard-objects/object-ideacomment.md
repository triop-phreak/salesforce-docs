---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff4364717bfcd9e0322381d64120484b0c6b7ffc2be46d4099851ee0603fa63d
title: IdeaComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ideacomment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideacomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98742695bef7b752d603ab1508833f4434984af0c338dc8762c91c8ec8ff8f89
products:
  - Salesforce Platform
---
# IdeaComment

Represents a comment that a user has submitted in response to an idea.

**note:** If you import these records, and need to set the value for an audit field, such as `CreatedDate`, contact Salesforce. Audit fields are automatically updated during API operations unless you request to set these fields yourself.

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommentBody

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### CommunityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** Community

### CreatorFullPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0

### CreatorName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0

### CreatorSmallPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0

### IdeaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Idea
- **Relationship type:** relationship
- **Refers to:** [Idea](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idea.html)

### IsHtml

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 14.0
- **Default value:** false

### UpVotes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0

## Usage

Use this object to track comments on ideas, which are users' text responses to ideas.

