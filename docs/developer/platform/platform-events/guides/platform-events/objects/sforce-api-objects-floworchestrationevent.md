---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fb64ea77df1a9d913f143ccbfb5a4dd7e765b5b2587bdec6d277dd436709d30
title: FlowOrchestrationEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-floworchestrationevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-floworchestrationevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10041def4b1c5955a048570ef8286b56a577a1572363b3cd863dc14d7e17d891
products:
  - Salesforce Platform
---

# FlowOrchestrationEvent

Notifies subscribers that a paused instance of an orchestration is ready to be resumed. This object is available in API version 53.0 and later.

A `FlowOrchestrationEvent` is automatically published when an assigned user completes a screen flow associated with an interactive step, when an asynchronous background step is completed, or when a MuleSoft step is completed.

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

### `EventPayload`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** Output parameters from the interactive, asynchronous background step, or MuleSoft step that generated the event.Setting the payload for manually published flow orchestration events isn't supported.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `OrchestrationInstanceId`

**Type:** string

**Properties:** Create

**Description:** The orchestration instance being tracked.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `StepInstanceId`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the step instance that generated the event.

### `StepStatus`

**Type:** picklist

**Properties:** Create, Nillable, Restricted picklist

**Description:** The resultant status of the step instance that generated the event. If specified, `StepInstanceId` is required. Possible values are:

-   `Canceled`—For internal use only.
-   `Completed`—The step instance completed.
-   `Discontinued`—For internal use only.
-   `Error`—The step instance or a screen flow associated with the step encountered an error.
-   `InProgress`—For internal use only.
-   `NotStarted`—For internal use only.
-   `Suspended`—For internal use only.

This field is available in API version 55.0 and later.

