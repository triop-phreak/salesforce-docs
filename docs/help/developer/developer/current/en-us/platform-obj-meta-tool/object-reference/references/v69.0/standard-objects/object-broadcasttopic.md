---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd213c1fdebf9522376979fa2cf841fbdc21c26f199f2043ba5ea186ba0122f
title: BroadcastTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-broadcasttopic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188a454ea606269eae6dc73c88546ed52b26fa820bcc898300054a01f689110d
products:
  - Salesforce Platform
---

# BroadcastTopic

Represents a definition of a broadcast topic. A broadcast topic is associated with a list of Experience Cloud network sites for Service Cloud and collaboration rooms for Sales Cloud.

## Version

Introduced in API version 54.0.

This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object with Sales Cloud, enable Slack Terms of Service and Sales Cloud for Slack App.
- To access this object with Service Cloud, enable Incident Management in Setup and Broadcast Site Banner in the Incident Management setup.

## Fields

### BroadcastReason

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0
- **Description:** Reason for the broadcast topic. This field differentiates between Service Cloud and Sales Cloud use cases.

The default value is `FeedChannels`.
- **Possible values:**
  - **FeedChannels** — FeedChannels (default) — Used in Sales Cloud and associates the topic with collaboration rooms.
  - **IncidentCommunication** — IncidentCommunication — Used in Service Cloud for Customer Service Incident Management and associates the topic with networks.
- **Default value:** FeedChannels

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the broadcast topic.

### IsFeatured

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the broadcast topic is featured (`true`) or not (`false`). This field is applicable only when BroadcastReason is FeedChannels. A featured topic displays the associated collaboration rooms to new users.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the broadcast topic.

### TopicType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Category for the broadcast topic.
- **Possible values:**
  - **DealsWon** — DealsWon — Feed of won deals to see your team's successes. This value appears when the Sales Cloud special access rules are enabled.
  - **DealsToWatch** — DealsToWatch — Feed of deals that have an amount above a specified value and are likely to close. This value appears when the Sales Cloud special access rules are enabled.
  - **Incident Communication** — Incident Communication — This value appears when the Service Cloud special access rules are enabled.

