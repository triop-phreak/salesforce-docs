---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 530adf2f5c42c380a44f7bf00b290608c66d1da161aaa8cbcfddee52d8f1534c
title: SalesMeetingBookedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-salesmeetingbookedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-salesmeetingbookedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3bf821900ec69066c17f69e6f696c6206a40c27ae7c6135f31c57a9e8fcb05a
products:
  - Salesforce Platform
---

# SalesMeetingBookedEvent

Notifies subscribers when a lead books a sales meeting via an inbound web agent or other service. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/SalesMeetingBookedEvent`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

To use this object, [Turn on Salesforce Inbox](https://help.salesforce.com/s/articleView?id=sales.inbox_setup_start_setup_assistant.htm&type=5) in Setup.

Users need the Use Inbox permission to subscribe to these events.

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `Orchestrator`

**Type:** string

**Properties:** None

**Description:** Required. The Salesforce tracking record created to start the meeting booking process.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Target`

**Type:** string

**Properties:** None

**Description:** Required. The contact or lead record being created or worked on to continue the meeting booking process.

