---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81ae9af198e0aa03eb00be4368e06022131f21b48d12100a2a91ad01092b1a3d
title: ChatterMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chattermessage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chattermessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb1df25c3c2f428abd123c579601848687eaf643e430806098ca7581eedc3366
products:
  - Salesforce Platform
---

# ChatterMessage

Represents a message sent as part of a private conversation in Chatter.

## Version

Introduced in API version 23.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### Body

- **Type:** textarea
- **Properties:** Update
- **Description:** Text of the message.

### ConversationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the conversation that the message is associated with.

### SenderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the sender.

### SenderNetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** ID of the Experience Cloud site from which the message was sent. This field is available only if digital experiences is enabled in your org.

### SentDate

- **Type:** dateTime
- **Properties:** Filter, Sort
- **Description:** Date the message was sent.

## Usage

Use this object to view and delete messages sent or received via private conversations in Chatter. Users can access this object if they have the Manage Chatter Messages and Direct Messages permission. Users with the Moderate Experiences Chatter Messages permission can access this object in Experience Cloud sites they’re a member of, only if the message has been flagged as inappropriate. This object is provided to allow administrators to view and delete users’ Chatter messages, for example, for compliance purposes.

Messages are hard deleted. That is, they’re removed completely without a trip to the Recycle Bin.

Deleting a message that resulted from sharing a file with someone doesn’t also delete the file.

