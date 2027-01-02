---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2256439ff71eb4061cd5f71be05480aef30d3ddc9c509e8b80b1f065f1f07938
title: ChatterConversationMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chatterconversationmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterconversationmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c82cdf9a2c71c213dc427d8b6ab2fdab12cd7e9542310ddda2103117bb24448
products:
  - Salesforce Platform
---

# ChatterConversationMember

Represents a member of a private conversation in Chatter. A member has either sent messages to or received messages from other conversation participants.

## Version

Introduced in API version 23.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ConversationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the associated ChatterConversation.

### MemberId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the conversation member.

## Usage

Use this object to view members of private conversations in Chatter. Users can access this object if they have the Manage Chatter Messages and Direct Messages permission. This object is read-only via the API and is provided only to allow administrators to view users' Chatter messages; for example, for compliance purposes.

