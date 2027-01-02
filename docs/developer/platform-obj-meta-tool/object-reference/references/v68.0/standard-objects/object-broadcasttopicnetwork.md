---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33ac0c9e81371e0192cc17240dc08582a12d77191b7112374a12ea12308f9cef
title: BroadcastTopicNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-broadcasttopicnetwork.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopicnetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f76fdfd1529c19504fa0a0b704a49080583d29740176caf861f03167a792378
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

