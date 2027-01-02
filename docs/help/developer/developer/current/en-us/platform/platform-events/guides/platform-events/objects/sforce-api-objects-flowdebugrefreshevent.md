---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8eb97a5d647ec1bd0bc11ef8b40fb9cee01b666ade48ca899733c2c68eb79c56
title: FlowDebugRefreshEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-flowdebugrefreshevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-flowdebugrefreshevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79158220f5d84f94994eac4435d0a17500ea10a3e17233d9b9a89ea1b04e2302
products:
  - Salesforce Platform
---

# FlowDebugRefreshEvent

Notifies subscribers when a flow debug run pauses or completes and its debug output panel in Flow Builder can be refreshed. This object is available in API version 65.0 and later.

A `FlowDebugRefreshEvent` is automatically published when a debug run for a flow is paused, encounters an error, or is completed.

## Supported Calls

`create()`, `describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers| |
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes| |
|Pub/Sub API| |
|Streaming API (CometD)| |

## Event Delivery Allocation Enforced

No

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `FlowVersion`

**Type:** string

**Properties:** Create, Nillable

**Description:** The version of the flow being debugged.

### `InterviewGuid`

**Type:** string

**Properties:** Create

**Description:** The global universal ID of the flow interview that generated the event.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

