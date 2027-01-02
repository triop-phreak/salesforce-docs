---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90b76be6d65de68d29233540474ca4a6eb80ce5d8969ac1545172450d6c27bc
title: DirectMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-directmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-directmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3846146351510596ae333ebece7903590fb75fca02288fb136d0919ff49e577c
products:
  - Salesforce Platform
---
# DirectMessage

Represents a direct message conversation between multiple users in Chatter.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- You must have the Manage Chatter Messages and Direct Messages permission enabled to access the DirectMessage object.

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** A default value that isn’t visible to users.

### Subject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Subject of the overall direct message conversation.

## Usage

DirectMessage is an object used by Salesforce to control DirectMessage conversations. It represents a record of a direct message conversation, but doesn’t include conversation data, such as posts or comments. It is most frequently used to moderate direct message data in order to meet data compliance regulations.

