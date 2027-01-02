---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e99ed5dcfec131ba347ab523e7298ee815c618140d599dcccad7b00a06ce67b
title: DocumentTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-documenttag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documenttag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e4dc1a0c5189e4d63be7d7ef0a21fdc8cff0277586fc0e913e37d55a258c8c9
products:
  - Salesforce Platform
---
# DocumentTag

Associates a word or short phrase with a Document.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### ItemId

- **Type:** reference
- **Properties:** Create, Filter
- **Description:** ID of the tagged item.

### Name

- **Type:** string
- **Properties:** Create, Filter
- **Description:** Name of the tag. If this value does not already exist, a new TagDefinition is created and becomes the parent of this Tag object. Otherwise, a TagDefinition with the same name becomes the parent of this Tag object. Parent relationships are created automatically.

### TagDefinitionId

- **Type:** reference
- **Properties:** Filter
- **Description:** ID of the parent TagDefinition object that owns the tag.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Restricted picklist
- **Description:** Defines the visibility of a tag.
- **Possible values:**
  - **Public** — The tag can be viewed and manipulated by all users in an organization.
  - **Personal** — The tag can be viewed or manipulated only by a user with a matching `OwnerId`.

## Usage

DocumentTag stores the relationship between its parent TagDefinition and the Document being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

