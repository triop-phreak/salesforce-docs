---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e96c23f2d868e2fbf9249a11d5b1499c580b4ce8c14ec0f2ddbbca53ef3fba4a
title: Event Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_event_tracking/mc_engagement_event_tracking.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_event_tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88e0c4d76e15e5870c26b57e8b498c46ee874fd20b7177ec56d19fc68abbfc3e
products:
  - Marketing Cloud Engagement
---
# Event Tracking

The SDK can track analytical events related to end-user interactions in your app. Use these events to orchestrate journeys or trigger in-app messages in response to user activity. Version 8 and later of the SDK support event tracking.

## Implement Event Tracking

A tracked event contains the event name and optional event attributes. Your app builds an event object according to your business requirements and then sends it to the SDK. When you define these events, make sure that the events implemented in the SDK are identical to the events defined in Marketing Cloud Engagement.

## Create an Event

To create an event in an Android app, use this example.

```
val event = EventManager.customEvent("EventName", mapOf("key1" to "value2", "key2" to "value2"))
```

To create an event in an iOS app, use this example.

```
let event = CustomEvent(name: "EventName", attributes: ["key1": "value1", "key2": "value2"])
```

## Track an Event

To track an event in an Android app, use this example.

```
SFMCSdk.track(event)
```

To track an event in an iOS app, use this example.

```
SFMCSdk.track(event: event)
```
