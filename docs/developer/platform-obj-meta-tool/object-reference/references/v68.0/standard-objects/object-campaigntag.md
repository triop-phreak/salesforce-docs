---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e08b9095553031eb57eb50c1a497e260d93af318aa950d72daeec5983ce10ed1
title: CampaignTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-campaigntag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigntag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5e14a9a2958a8a469d417cf69e8d5718593eb84aef455276e769aefa5a8a5b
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

