---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f669e6696c55f59e38e30e50c19ab41b7d0427f3ab8829f7d252f765ef466d89
title: BroadcastTopicNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-broadcasttopicnetwork.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopicnetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47e900d03bc83749b35e4e2fd43672df79fc325578fb9bef6f5b76525ca20de2
products:
  - Salesforce Platform
---

# BroadcastTopicNetwork

Represents a link between a broadcast topic and the Experience Cloud network site for Service Cloud.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object with Service Cloud, enable Incident Management in Setup and Broadcast Site Banner in the Incident Management setup.

## Fields

### BroadcastTopicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The BroadcastTopic ID that's linked to the Network.

This field is a relationship field.
- **Relationship name:** BroadcastTopic
- **Relationship type:** masterdetail
- **Refers to:** [BroadcastTopic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopic.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the broadcast topic that's assigned to the network.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Network ID that's linked to the BroadcastTopic..

This field is a relationship field.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BroadcastTopicNetworkChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

