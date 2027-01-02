---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3a61efa07694312cb13e7625205e213e5e33da2a8ebda10fdf268c158a5fad1
title: AppvlWorkItemNtfcnEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-appvlworkitemntfcnevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-appvlworkitemntfcnevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0b298ec6ed79f92d9ffda624ce7e95de70026743d484d498d54ffd88071a50a
products:
  - Salesforce Platform
---

# AppvlWorkItemNtfcnEvent

Tracks the asynchronous management of notification systems in Advanced Approvals. This object is available in API version 66.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes| |
|Pub/Sub API| |
|Streaming API (CometD)| |

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available in Enterprise, Professional, Unlimited, and Developer Editions where Advanced Approvals is enabled.

## Fields

### `ApprovalFlowApiName`

**Type:** string

**Properties:** None.

**Description:** Required. The API name of the approval workflow.

### `ApprovalStepApiName`

**Type:** string

**Properties:** Nillable

**Description:** The unique API name of the approval step.

### `ApprovalWorkItemId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the approval work item. This field is a relationship field.

**Relationship Name:** ApprovalWorkItem

**Refers To:** ApprovalWorkItem

### `ApprovalWorkItemName`

**Type:** string

**Properties:** Nillable

**Description:** The name of the approval work item.

### `CorrelationIdentifier`

**Type:** string

**Properties:** None

**Description:** Required. The correlation ID associated with the notification.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `NotificationAssigneeId`

**Type:** reference

**Properties:** None

**Description:** Required. The ID of the user, group, or queue that receives the approval notification. This field is a polymorphic relationship field.

**Relationship Name:** NotificationAssignee

**Refers To:** Group, Group, User

### `NotificationBody`

**Type:** string

**Properties:** Nillable

**Description:** The content body of the notification.

### `NotificationChannel`

**Type:** string

**Properties:** None

**Description:** Required. The channel used to send the notification.

### `NotificationReason`

**Type:** string

**Properties:** None

**Description:** Required. The reason within an approval step's lifecycle that triggers the notification. For example, when an approval work item is moved from one user to another, a reassignment notification is sent to the user.

### `NotificationSubject`

**Type:** string

**Properties:** Nillable

**Description:** The subject of the notification.

### `RelatedRecordIdentifier`

**Type:** string

**Properties:** None

**Description:** Required. The ID of the record that's submitted for approval.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** None

**Description:** Required. The unique identifier for the notification.

