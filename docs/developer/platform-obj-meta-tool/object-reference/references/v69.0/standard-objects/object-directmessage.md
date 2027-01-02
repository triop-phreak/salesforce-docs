---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 667bc53dc047c83c916de9b7bffd312a0405700f85c7a4531d40c04b58b2516f
title: DirectMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-directmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-directmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92e862142aa83ce829f97a5dbd2467678b3d606058b3dd8b390d33f3a599a40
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

