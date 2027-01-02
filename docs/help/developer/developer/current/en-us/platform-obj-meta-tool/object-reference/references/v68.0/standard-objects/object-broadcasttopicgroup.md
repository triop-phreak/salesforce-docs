---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5281e51467ba9e204494f1636b41d35a3d58e426c0ba90eae49a0eba5568115
title: BroadcastTopicGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-broadcasttopicgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopicgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba970f7d74aefd7ca212cd5af9e536e6bd8e57d9aec12d297460a165b6bed85
products:
  - Salesforce Platform
---
# BroadcastTopicGroup

Represents a junction object that relates a group to an alert type broadcast topic. The broadcast sends the alert to this group.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Enable Customer Service Incident Management and Broadcast Alert. To create a BroadcastTopicGroup record, set the BroadcastReason field of the associated BroadcastTopic to Incident Communication.

## Fields

### BroadcastTopicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the broadcast topic.

This field is a relationship field.
- **Relationship name:** BroadcastTopic
- **Relationship type:** masterdetail
- **Refers to:** [BroadcastTopic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcasttopic.html)

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the group where the alert of the associated BroadcastTopic record with an `Alert` `BroadcastType` is sent to.

This field is a relationship field.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Name of the broadcast topic group.

This field is optional.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BroadcastTopicGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

