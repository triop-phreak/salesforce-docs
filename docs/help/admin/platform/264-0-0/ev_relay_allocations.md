---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eec3e37af963a2aa045e79d7abdd6c0d5ebbc7d42b1b3b634ed880097e87df3
title: Event Relay Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_allocations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_allocations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 530ae1c776b334ff10846a1f6da41df6fa029404be1810e690488c37c268fef8
description: Check out allocations related to the event relays that you can create and events relayed to Amazon EventBridge.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Relay Allocations

Check out allocations related to the event relays that you can create and events relayed to Amazon EventBridge.

Number of Event Relays

The maximum number of event relays that you can create is 200.

Events Delivered to Amazon EventBridge

The maximum number of platform events and change events delivered to Amazon EventBridge in the last 24 hours across all event relays corresponds to your event allocations. The event delivery usage is counted when the event is delivered to Amazon EventBridge. It isn’t counted when the event is stored in the event bus before delivery. The event delivery allocations are common for platform events and change events. Also, they’re shared with CometD clients, Pub/Sub API clients, and empApi Lightning components. For more information, see [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) in the Platform Event Developer Guide and [Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm) in the Change Data Capture Developer Guide.