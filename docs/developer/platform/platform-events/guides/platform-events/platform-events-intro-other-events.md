---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7af1f7b4a2a03fd79d992cbc9927e8bb7859f03dbdfc8b6ee3b847d239f08cf6
title: What’s the Difference Between the Salesforce Events?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-intro-other-events.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-intro-other-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff9b0cf124ee0ee43dc24783f8dd910725b74865875140166d8b729cc84ef623
products:
  - Salesforce Platform
---

# What’s the Difference Between the Salesforce Events?

Salesforce offers various features that use events, some of which are based on standard platform events. Other features are event-like but aren’t event notifications.

## Custom Events

You can use the following types of events to generate and deliver custom messages.

**Custom Platform Events**

Use custom platform events to deliver secure, scalable, and customizable event notifications within Salesforce or from external sources. Custom platform event fields are defined in Salesforce and determine the data that you send and receive. Apps can publish and subscribe to platform events on the Lightning Platform or in external systems.

**Generic Events**

Generic events are custom events that contain arbitrary payloads. With a generic event, you can’t define the schema of the event.

## Data Events

The following types of events are tied to Salesforce records.

**Change Data Capture Events:** Salesforce publishes Change Data Capture events for record and field changes.

**PushTopic Events:** PushTopic events track field changes in Salesforce records and are tied to Salesforce records.

## Custom and Data Event Comparison

For a comparison of custom and data events, see [Streaming Event Features](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/event_comparison.htm) in the [Streaming API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/intro_stream.htm).

## Standard Events: Security, Apex, and Monitoring

Salesforce publishes the following examples of standard platform events. These predefined events enable monitoring of security-related actions and user actions in Salesforce.

**Asset Token Events**

Subscribe to an AssetTokenEvent stream to monitor OAuth 2.0 authentication activity. Salesforce publishes an asset token event upon successful completion of an OAuth 2.0 asset token flow for a connected device.

**Batch Apex Error Events**

Subscribe to an BatchApexErrorEvent stream to catch errors that occur during batch Apex job execution. You can receive all types of errors and exceptions, including uncatchable exceptions, such as Apex limit exceptions.

**Real-Time Event Monitoring**

Real-Time Event Monitoring provides standard platform events that you can subscribe to for monitoring user activity in real time, such as logins and running reports. For example, you can subscribe to the event channel for LoginEventStream to receive notifications when users log in.

## Event-Like Features

The following features can trick you into being streaming events, but they’re not.

**Event Monitoring Log**

Like Real-Time Event Monitoring, you can use Event Monitoring to track user activity, such as logins and running reports. Unlike Real-Time Events, Event Monitoring doesn’t send real-time notifications. Instead, it stores user activity in a log that you can query.

**Transaction Security Policies**

A transaction security policy evaluates user activity, such as logins and data exports, and trigger actions in real time. When a policy is triggered, notifications are sent through email or in-app notifications. You can use standard actions, such as blocking an operation, or custom actions defined in Apex.

**Calendar Events**

A calendar event is an appointment or meeting that you create and view in the user interface. In SOAP API, the Event object represents a calendar event. These events are calendar items and not notifications that software systems send.

**See Also**  


-   [Standard Platform Event Objects](https://developer.salesforce.com/docs/platform/platform-events/guide/objects/platform-events-standard-platform-event-objects.md)

