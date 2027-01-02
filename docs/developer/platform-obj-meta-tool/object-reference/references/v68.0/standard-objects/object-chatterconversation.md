---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d394c7e82d9071fef31d9514be1f26ed6bc7456bab286702549066649313d7ca
title: ChatterConversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-chatterconversation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterconversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20b0a3aa0b7e29c78162fcdd9412dbcd3695424be6d822f12f8697f4eea2f8bf
products:
  - Salesforce Platform
---
# ChatterConversation

Represents a private conversation in Chatter, consisting of messages that conversation members have sent or received.

## Version

Introduced in API version 23.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### Id

- **Type:** ID
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** ID of the conversation.

## Usage

Use this object to identify private conversations in Chatter. Users can access this object if they have the Manage Chatter Messages and Direct Messages permission. This object is read-only via the API and is provided only to allow administrators to view users' Chatter messages; for example, for compliance purposes.

