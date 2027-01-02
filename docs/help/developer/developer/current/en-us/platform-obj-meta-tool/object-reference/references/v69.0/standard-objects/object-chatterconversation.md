---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dc34c2e173752abeb3be1c38a1a3d48708987b49ad62123028d41ce297f81e3
title: ChatterConversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chatterconversation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterconversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4b4fb91d38fcc7e38d23a0edf70dff243c90aacdd876ac909521b8a98401a64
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

