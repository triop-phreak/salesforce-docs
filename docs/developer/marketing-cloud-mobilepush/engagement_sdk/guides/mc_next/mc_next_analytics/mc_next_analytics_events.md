---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 605ccaa3d16bb984d34b1a27e7cdb3c4c1322d7bf0a197ae02e93854c97b7c37
title: Event Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_analytics/mc_next_analytics_events.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df9546647f23007f89ebb735ce049b5b31176629d07262d61716d00bdb9f2c90
products:
  - Marketing Cloud Engagement
---
# Event Tracking

Mobile App Messaging SDK has methods that you can use to track analytical events related to end-user interactions in your app. You can use these events to orchestrate journeys or trigger in-app messages in response to real-time user activity.

## Implement Event Tracking

A tracked event contains the event name and optional event attributes. Your app builds an event object according to your business requirements and then sends it to the MobilePush SDK. When you define these events, make sure that the events implemented in the SDK are identical to the events defined in Marketing Cloud Engagement.

## Create the Event

To create an event in an Android app, use this example.

```
val event = EventManager.customEvent("EventName", mapOf("key1" to "value2", "key2" to "value2"))
```

To create an event in an iOS app, use this example.

```
let event = CustomEvent(name: "EventName", attributes: ["key1": "value1", "key2": "value2"])
```

## Track the Event

To track an event in an Android app, use this example.

```
SFMCSdk.track(event)
```

To track an event in an iOS app, use this example.

```
SFMCSdk.track(event: event)
```

## Flush Events

To trigger existing analytics that are queued to be sent, use the `flush` function.

To flush events in an Android app, use this example.

```
SFMCSdk.flush()
```

To flush events in an iOS app, use this example.

```
SFMCSdk.flush()
```

## Send an Event Immediately

To send events immediately in an Android app, use this example.

```
SFMCSdk.sendImmediate(event)
```

To send events immediately in an iOS app, use this example.

```
SFMCSdk.sendImmediate(event: event)
```
