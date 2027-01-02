---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 904ff0d683b9ee829b50d6da9f5d637e9f5d240327a8955afe16472db80b3318
title: WorkItemEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workitemevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitemevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3b1432cb83cf0386b46de43df886f9725983f75d49c19b2faf7e5278c3b8858
products:
  - Salesforce Platform
---
# WorkItemEvent

Represents real-time notifications for work item status changes in a Lifecycle Center project.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0
- **Description:** The universally unique identifier (UUID) for the event.

### NewStatus

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The work item status after the lifecycle update, such as Ready to Promote or Promoted.

### OldStatus

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The work item status before the lifecycle update, such as In Progress.

### Project

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The ID of the project that contains the work item.

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** The event bus replay ID. Subscribers can use this value to replay event messages within the retention window.

### WorkItemName

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The name of the work item. For example, WI-000001.

