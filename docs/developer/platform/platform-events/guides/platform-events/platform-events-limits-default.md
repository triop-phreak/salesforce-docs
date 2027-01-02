---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83aa202dc61804fc08d1ec21f9fbe3855ddbfd31cb9c7fb6cb236f92998be8a3
title: Default Platform Event Allocations for Event Publishing and Delivery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-limits-default.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-default.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a610b11a1bf47211faed1ce2392eb4743ecfdeef84ec8e5e4ee43b6794909cb
products:
  - Salesforce Platform
---

# Default Platform Event Allocations for Event Publishing and Delivery

If your org has no add-on licenses, default allocations apply for event publishing and delivery that can’t be exceeded. The default allocations are enforced to ensure fair sharing of resources in the multitenant environment and to protect the service.

- The event publishing allocation is how many event messages you can send to the event bus per hour by using any method, including Apex, Pub/Sub API and other APIs, flows, and processes.
- The event delivery allocation is how many event messages can be delivered in a 24-hour period to Pub/Sub API and CometD subscribers, `empApi` Lightning components, and event relays. It excludes non-API subscribers, such as Apex triggers, flows, and Process Builder processes. Published event messages that are delivered to non-API subscribers, such as Apex triggers, flows, and Process Builder processes, don’t count against the delivery allocation.
- The event delivery allocation is shared between high-volume platform events and Change Data Capture events.

## Event Delivery Usage Combined for All Subscribers

The number of delivered events to clients is counted for each subscribed client, including event relays. If you have multiple client subscribers, your usage is added across all subscribers. For example, you have an Unlimited Edition org with a default allocation of 50,000 events in a 24-hour period. Within a few hours, 20,000 event messages are delivered to two subscribed clients. So you consumed 40,000 events and are still entitled to 10,000 events within the 24-hour period.

## How Is Event Publishing and Delivery Usage Calculated?

The event hourly publishing and daily delivery limits are rolling limits. The hourly publishing usage is calculated for the number of publishes in the last hour. Similarly, the daily delivery usage is calculated for the number of delivered events in the last 24 hours. As time goes by, the usage is updated. The event publishing limit is checked when a new event is published. The event delivery limit is checked when a new event is received.

To learn more about how event usage is calculated against your event allocations, see [Learn About Daily Rate Limits](https://trailhead.salesforce.com/content/learn/modules/app-development-without-limits/app-development-without-limits-rate) in the [App Development Without Limits](https://trailhead.salesforce.com/content/learn/modules/app-development-without-limits) Trailhead module.

## Default Allocations

| Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Applies to                                                                                                              | Doesn't apply to                                    | Performance and Unlimited Editions | Enterprise Edition and Professional Edition (with API Add-On) | Developer Edition |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------- | ----------------- |
| Event Delivery: maximum number of delivered event messages in the last 24 hours, shared by all clients.<br><br>To increase this allocation by purchasing an add-on, see [Which Allocations Can Be Increased?](#which-allocations-can-be-increased).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Pub/Sub API, CometD, `empApi` Lightning component, and event relays                                                     | Apex triggers, flows, and Process Builder processes | 50,000                             | 25,000                                                        | 10,000            |
| Event Delivery for Salesforce Order Management: maximum number of delivered event messages in the last 24 hours, shared by all clients.<br><br>This allocation is provided with the purchase of a Salesforce Order Management license.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Pub/Sub API, CometD, `empApi` Lightning component, and event relays                                                     | Apex triggers, flows, and Process Builder processes | 100                                | 100                                                           | 100               |
| Event Delivery for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS: maximum number of delivered event messages in the last 24 hours, shared by all clients.<br><br>This allocation is per license and is provided with the purchase of Digital Engagement, Contact Center, or Einstein 1 Service.                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Pub/Sub API, CometD, `empApi` Lightning component, and event relays                                                     | Apex triggers, flows, and Process Builder processes | 25,000                             | 25,000                                                        | 25,000            |
| Event Publishing: maximum number of event messages published per hour.<br><br>To increase this allocation by purchasing an add-on, see [Which Allocations Can Be Increased?](#which-allocations-can-be-increased).<br><br>In addition to the event publishing allocation, daily API request allocations are consumed if you publish events with REST API, SOAP API, or Bulk API. If you publish events with Pub/Sub API, Apex, flows, or processes, the daily API request allocations aren't consumed. See [API Request Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) in the _Salesforce Developer Limits and Allocations Quick Reference_. | All publishing methods, including Apex, Pub/Sub API, REST API, SOAP API, Bulk API, flows, and Process Builder processes | None                                                | 250,000                            | 250,000                                                       | 50,000            |

## Why Is the Publishing Allocation Higher than the Delivery Allocation?

The set of clients that the publishing allocation applies to is different than the one for the delivery allocation. The publishing allocation applies to all publishing methods. The delivery allocation applies to a subset of clients. It doesn’t apply to Apex triggers, flows, and Process Builder processes. For example, if you use Apex to publish events and an Apex trigger to subscribe to events, you consume the publishing allocation and not the delivery allocation. In this case, you can publish and process more events with the higher publishing allocation than when using other types of subscriber clients. Alternatively, if you use Apex to publish events and Pub/Sub API to subscribe to events, both the publishing and delivery allocations apply.

**note:** Even though Apex triggers, flows, and Process Builder processes don’t count against the event delivery limit, their event processing rate depends on the subscriber processing time and volume of events received. A higher processing time and event volume means that it takes longer for the subscriber to reach the tip of the event stream.

## How to Avoid Exceeding Event Allocations

Proactively monitor your event usage. For more information, see [Monitor Event Usage Against Your Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-monitor.md) and [Monitor Event Usage with SOQL Queries by Using PlatformEventUsageMetric](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-usage-metric.md). When your event publishing usage gets close to the allocation, try these methods to reduce the consumption of delivered events.

- Use stream filtering to reduce the amount of events delivered to the subscriber and receive only relevant events. For more information, see [Filter Your Stream of Platform Events with Custom Channels](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-section.md).
- Make sure you don’t have unnecessary subscribers. Each event delivered to a subscriber counts against the event delivery allocation.

**note:** When counting events, Salesforce can’t confirm whether an event sent from the server reaches the client. Usage is
measured asynchronously from event publishing and delivery, which can cause discrepancies between event counts measured
by Salesforce and counts observed by clients, due to connection status and errors.

For CometD subscribers, events are counted as sent when they are ready to send (that is, when they can be
returned in response to a `/meta/connect` call). Any unrequested events dropped because the client did not request those
events within the 40-second request window are still considered as sent.

## What to Do If You Exceed the Event Publishing Allocation

If you exceed the hourly event publishing allocation, the publish call fails with the `LIMIT_EXCEEDED` error. When the limit’s reached, the events aren’t published or queued. You must wait for the limit usage to decrease, and then republish the events.

## What to Do If You Exceed the Event Delivery Allocation

If you exceed the default event delivery allocation, an error is returned and the subscription is disconnected.

- The error you receive in a CometD client is: `403::Organization total events daily limit exceeded`. The error is returned in the Bayeux `/meta/connect` channel when a CometD subscriber first connects or in an existing subscriber connection. For more information, see [Streaming API Error Codes](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/streaming_error_codes.htm) in the [Streaming API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/intro_stream.htm).
- The error code that you receive in a Pub/Sub API client is: `sfdc.platform.eventbus.grpc.subscription.limit.exceeded`. And the error message is: `You have exceeded the event delivery limit for your org`.

When the client reaches the event delivery allocation, perform one of these steps.

- Keep the subscriber disconnected for a temporary time. While the subscriber is disconnected, the event usage for the last 24 hours decreases after some time. The events received in Salesforce during the disconnected state are stored for the retention period of 72 hours. After usage decreases, resume the subscription from where it left off and receive events. You can retrieve stored event messages with Pub/Sub API and CometD using the Replay ID.
- If you reach the event delivery limit often and your event volume is high, consider purchasing an add-on to increase your event allocations by contacting your Salesforce Account Representative. See [Which Allocations Can Be Increased?](#which-allocations-can-be-increased)

## Which Allocations Can Be Increased?

You can increase the event delivery allocation via a platform events add-on. To purchase a platform events add-on, contact your Salesforce Account Representative. The add-on moves your event delivery usage to a monthly entitlement model and allows for spikes in usage. The add-on also increases your event publishing allocation for platform events. See [Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-entitlement.md).

**See Also**

- [Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-entitlement.md)
- [Monitor Event Usage Against Your Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-monitor.md)
- [_Change Data Capture Developer Guide_: Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm)
- [_Salesforce Developers Blog_: How to Work Within Platform Events Delivery Limits](https://developer.salesforce.com/blogs/2021/08/how-to-work-within-platform-events-delivery-limits)
- [_Pub/Sub API Developer Guide_](https://developer.salesforce.com/docs/platform/pub-sub-api/overview)
- [_Salesforce Help_: Event Relay](https://help.salesforce.com/s/articleView?id=platform.ev_relay_intro.htm&type=5)
- [_Streaming API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/intro_stream.htm)
