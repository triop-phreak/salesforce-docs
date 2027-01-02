---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 640102cab7d2cc4cef6060282312c8e35ee97a57d06f7cc0df3bec5858267dff
title: Event Delivery Usage for Filtered Streams
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-allocations.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b43aa316e735413171d6a312e3076b7e2e79dc5c11d7a07f2ed778071249287
products:
  - Salesforce Platform
---

# Event Delivery Usage for Filtered Streams

The event delivery allocation applies to the number of events delivered after the filter is applied and not before filtering. Because a filter can reduce the number of events delivered to a subscriber, using a filter helps lower a subscriber's usage of the event delivery allocation.

For example, a client subscribes to a channel to receive order events, and the event bus contains 100 such events to deliver. But the channel member for Order_Event__e has a filter that matches only order events with certain values for the city and amount fields. Out of the 100 order events, 15 match the field values and are delivered. The event delivery usage is in this case 15 events and not 100. For more information about the event delivery allocation, see [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm).

