---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2cba544ba7dd7199920b21ae1d6fff96cc5171b8f3b053f52d76aa25357eb92
title: OmniSupervisorConfigQueue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-omnisupervisorconfigqueue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfigqueue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5cdecd22d8833f63987a66d1dfb9296705bd291cd93a903b8b02a211da0426a
products:
  - Salesforce Platform
---
# OmniSupervisorConfigQueue

Represents the queues that are visible to the supervisors of a Command Center for Service configuration. The queue, if visible, appears in the Queues Backlog and Assigned Work tabs of Command Center for Service.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- Only authenticated internal and external users can access this object.

## Fields

### OmniSupervisorConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** om

A unique identifier for the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** OmniSupervisorConfig
- **Relationship type:** masterdetail
- **Refers to:** [OmniSupervisorConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html)

### QueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A unique identifier for the queue that’s made visible to the supervisors who are assigned to the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** Queue
- **Relationship type:** relationship
- **Refers to:** Queue

