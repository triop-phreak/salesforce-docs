---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7fba19e9cd0e07184de4c3e077b8cd37e2b08ee0f8ecdfb282c486b877fe5cf
title: EventBusSubscriber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-eventbussubscriber.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventbussubscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aab42efd5b2c909b97842490c09d1b843313eea5fdc88b3df20214cb6646b0dc
products:
  - Salesforce Platform
---
# EventBusSubscriber

Represents a trigger, process, or flow that’s subscribed to a platform event or a change data capture event. Doesn’t include CometD or Pub/Sub API subscribers.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- EventBusSubscriber is read only and can only be queried. As of Summer ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the subscriber. For example, the trigger ID.

### IsPartitioned

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates whether the platform event Apex trigger is configured with parallel subscriptions (`true`) or not (`false`). The default value is `false`. See [Platform Event Processing at Scale with Parallel Subscriptions for Apex Triggers](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_ps.htm) in the Platform Events Developer Guide.

### LastError

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The error message that the last thrown `EventBus.RetryableException` contains. This field applies to Apex triggers only.

### LastProcessed

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The replay ID of the last event that the subscriber processed. This field replaces `Position` as of API level 66.0.

### LastPublished

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The replay ID of the last published event. This field replaces `Tip` as of API level 66.0.

  **note:** For high-volume platform events and change events, the value for Tip isn’t available and is always -1.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the subscribed item, such as the trigger or process name. If the subscribed item’s name is “Process”, at least one flow Pause element is subscribed to the event.

### Position

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The replay ID of the last event that the subscriber processed. This field has been deprecated as of API level 66.0 and should no longer be used. Use `LastProcessed` instead. This field may not be properly represented if the value exceeds the maximum integer size.

### Retries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The number of times the trigger was retried due to throwing the `EventBus.RetryableException`. This field applies to Apex triggers only.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the status of the subscriber. Can be one of these values:

For more information, see [View and Manage an Event’s Subscribers on the Platform Event’s Detail Page](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_get_subscribers_apex.htm) in the Platform Events Developer Guide.
- **Possible values:**
  - **Error** — Error — The subscriber was disconnected and stopped receiving published events. A trigger reaches this state when it exceeds the number of maximum retries with the `EventBus.RetryableException`. Trigger assertion failures and unhandled exceptions don’t cause the error state. We recommend limiting the retries to fewer than nine times to avoid reaching this state. When you fix and save the trigger, or for a managed package trigger, if you redeploy the package, the trigger resumes automatically from the tip, starting from new events. Also, you can resume a trigger subscription in the subscription detail page that you access from the platform event page.
  - **Repartitioning** — Repartitioning — The system is in the process of modifying the trigger's parallel subscription configuration.
  - **Running** — Running — The subscriber is actively listening to events. If you modify the subscriber, the subscription continues to process events.
  - **Suspended** — Suspended — The subscriber is disconnected and can’t receive events because a Salesforce admin suspended it or due to an internal error. You can resume a trigger subscription in the subscription detail page that you access from the platform event page. To resume a process, deactivate it and then reactivate it. If you modify the subscriber, the subscription resumes automatically from the tip, starting from new events.

### Tip

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The replay ID of the last published event. This field has been deprecated as of API level 66.0 and should no longer be used. Use `LastPublished` instead. This field may not be properly represented if the value exceeds the maximum integer size.

  **note:** For high-volume platform events and change events, the value for Tip isn’t available and is always -1.

### Topic

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the subscription channel that corresponds to a platform event or change event. For a platform event, the topic name is the event name appended with `__e`, such as `MyEvent__e`. For a change event, the topic is the name of the change event, such as `AccountChangeEvent`.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The subscriber type (`ApexTrigger`). If the subscriber is a process or flow Pause element, the type is blank.

## Usage

Use EventBusSubscriber to query details about subscribers to a platform event. You can get all subscribers for a particular event by filtering on the `Topic` field, as follows.

```
SELECT ExternalId, Name, Position, Status, Tip, Type
FROM EventBusSubscriber
WHERE Topic='Low_Ink__e'
```

