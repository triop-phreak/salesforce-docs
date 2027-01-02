---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65929e0152d12918b810e25988e53f0b1cb191e3c5b78cc996baf691243af35b
title: StreamingChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-streamingchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-streamingchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f14a9ab67aa102cb9e608446cb6b7186121120aabf0c1ba528cdbcc304a0d90
products:
  - Salesforce Platform
---
# StreamingChannel

Represents a channel that is the basis for notifying listeners of generic Streaming API events.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - This object is available only if Streaming API is enabled for your org.
- Users with the Create permission can create this record.
- You can create a permission set and grant users read and create access to all streaming channels in the org. This access isn’t for a specific channel, like with user sharing.
- You can apply user sharing to StreamingChannel. You can restrict access to receiving or sending events on a channel by sharing channels with specific users or groups. Channels shared with public read-only or read-write access send events only to clients subscribed to the channel that also are using a user session associated with the set of shared users or groups. Only users with read-write access to a shared channel can generate events on the channel, or modify the actual StreamingChannel record.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the StreamingChannel. Limit: 255 characters.

**Label:** Description

### IsDynamic

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** `true` if the channel gets dynamically created on subscribe if necessary, `false` otherwise.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Descriptive name of the streaming channel. Limit: 80 characters, alphanumeric and “_”, “/” characters only. Must start with “/u/”. This value identifies the channel and must be unique.

**Label:** Streaming Channel Name

## Dynamic Streaming Channel

Streaming API generic streaming supports dynamic streaming channel creation, which creates a StreamingChannel when a client first subscribes to the channel. To enable dynamic streaming channels in your org, from Setup, enter `User Interface` in the Quick Find box, then select **User Interface**. Enable **Enable Dynamic Streaming Channel Creation**. You can also enable dynamic channel creation in Metadata API using EventSettings.

