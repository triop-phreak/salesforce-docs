---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c16e98a4a553bce2cc11861c432e959619490fe481fbd12e0a05a1b2b10e4f08
title: Event Delivery Usage for Filtered Streams
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filter-event-allocations.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-event-allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45d6e9291f9323caacd477e370df67d8778e8dcb3cc9071b264b585bfc7f96dd
products:
  - Salesforce Platform
---

# Event Delivery Usage for Filtered Streams

The event delivery allocation applies to the number of events delivered after the filter is applied and not before filtering. Because a filter can reduce the number of events delivered to a subscriber, using a filter helps lower a subscriber's usage of the event delivery allocation.

For example, a client subscribes to a channel to receive account change events, and the event bus contains 100 such events to deliver. But the channel member for AccountChangeEvent has a filter that matches only accounts whose `Industry` field is set to `Agriculture`. Out of the 100 account change events, 15 match this field value and are delivered. The event delivery usage is in this case 15 events and not 100. For more information about the event delivery allocation, see [Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm).

