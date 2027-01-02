---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2de3531809baa40ee3c9528fabbf093d6a662ae74a48775cfa0c2d05a858002
title: CampaignTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaigntag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigntag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3db960b0eb317fcbc817cba5e134f4bb6dbb4897bc1870f9ecc72c9c0ceb236
products:
  - Salesforce Platform
---

# CampaignTag

Associates a word or short phrase with a Campaign.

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

CampaignTag stores the relationship between its parent TagDefinition and the Campaign being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

