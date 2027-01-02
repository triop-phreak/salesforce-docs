---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4262a837f7dc9cf0f455686efa78a19ee66c4e8fcda4ca12823d46bc8a1ad1be
title: Snippet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-snippet.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-snippet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 074cf2e98c127d80b4cb586ec594c0d5316478c5a8a7c106a0bf3b118913996a
products:
  - Salesforce Platform
---
# Snippet

Represents a snippet, which is a container for rich text that can be reused across Account Engagement emails and email templates.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Snippets are available in Account Engagement business units with the Sales, CRM, or Service permission set license.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the snippet. Limited to 32 KB.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. This field value is unique to your org and is required for a Snippet to be resolved in marketing content. Label is **API Name**.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the snippet.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of content a snippet includes. Allowable values are: Date, Image, Link, Text. This field is for organizational purposes.

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The body content of a snippet. This field can contain plain or rich text. The value of a snippet is resolved when a marketing email is sent. The field does not support emojis, HTML, or image files.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SnippetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

