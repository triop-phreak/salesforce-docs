---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f80935494d50e6404788affa3ec500f3ed7bf1bff1bafc04630d14e3ffbd927
title: Order of Events in Parallel Subscriptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-order-events.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-order-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4019c212e9385e073d921cacc1de9c075b3275150d2f6b91a3d28d075ec91b4
products:
  - Salesforce Platform
---

# Order of Events in Parallel Subscriptions

The order of events that get distributed to the parallel subscriptions doesn't always match the order of events in the event bus.

Events are distributed based on the hash value of the partition key. If the partition key values are unique for consecutive events, such as an order ID or the `EventUuid` field values, the hash values are likely to be unique, although that’s not guaranteed. In this case, the events are probably sent to different partitions for processing and processed out of order.

If the partition key values are identical for consecutive events, like a region value of EMEA, the hash values are identical. The events are sent to the same partition for processing and are processed in order. The hash logic for the partition key is case-sensitive, so the computed hash values for `EMEA` and `emea` are different. If the partition key value is null, the empty string is used as the basis of the hash value and events are processed by only one partition.

**See Also**  


-   [Choosing a Partition Key](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-choose-key.md)

