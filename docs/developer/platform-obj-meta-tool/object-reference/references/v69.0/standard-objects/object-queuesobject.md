---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d3039440e32d1888795e111c30d0eec33c5611e77214c92136989e25e4a87ba
title: QueueSobject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-queuesobject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-queuesobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afea35090688403d1be5d9027566cd0c0f01d988dce6744563ba400b619d7588
products:
  - Salesforce Platform
---
# QueueSobject

Represents the mapping between a queue Group and the types associated with the queue, including custom objects.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.
- A queue is a Group whose `Type` is `Queue`. To create a Group, you must have the Manage Users permission.

## Fields

### QueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of a queue.

This field is a relationship field.
- **Relationship name:** Queue
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** A list of object types that can be associated with the queue specified by the `QueueId`.

## Usage

Use this object to associate a queue with the sObject that can be associated with the queue, including custom objects.

**warning:** You can't update or insert more than 18 queues at once when using the Bulk API.

