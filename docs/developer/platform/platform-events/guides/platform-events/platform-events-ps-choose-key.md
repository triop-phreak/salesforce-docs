---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 200c2cbd11edb4908299126f15f30903be1d35a45e41891f83b7ce159986da15
title: Choosing a Partition Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-choose-key.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-choose-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7007bb2791d83419df30c1c2d16330ebc1288e1289cac0a506fa1f34b76cd39
products:
  - Salesforce Platform
---

# Choosing a Partition Key

Which event field you choose for the partition key depends on whether you want to maximize the trigger’s performance or whether the order of event processing is important.

## Choosing a Partition Key for Best Performance

For the best performance, and if event ordering isn’t a concern, make sure to select a partition key that contains a wide range of values, such as IDs. That way, the received events are more likely to be evenly distributed across the subscriptions based on the hash value that the system generates for the partition key field. For example, the `EventUuid` system field or a required custom field containing ID values, such as record IDs, provides a wide range of unique values.

If you choose an event field that doesn’t contain a wide range of values, the processing of partitions can sometimes be less performant. For example, if you choose an event field that contains names of US regions, and if there are more events in the South region, the partition for the South region has more events to process than the partitions for other regions. This processing isn’t efficient.

## Avoiding Record Contention and Locking

Depending on your implementation, more than one parallel subscription can attempt to perform a DML operation on the same record, such as a record update. In this situation, a possible result is that the system waits for one partition to finish processing the record before the second partition starts the processing. The record contention can cause latency, delays in event processing, or errors.

To avoid the contention issues, choose a partition key that ensures the placement of events that access the same records in the same partition.

## Choosing a Partition Key for In-Order Event Processing

If you want to preserve the order of events for events that have the same partition key, choose a partition key that contains hard-coded values, such as categories or regions. Events with identical partition key values are processed by the same partition in their original received order in the event bus.

For example, if the trigger is configured with two partitions and five events are received, and the first and second event contain a partition key of APAC, they’re processed in order by one partition. The next three events have the partition key of EMEA, and they’re processed in order by another partition.

**See Also**  


-   [Order of Events in Parallel Subscriptions](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-order-events.md)
-   [Platform Event Processing at Scale with Parallel Subscriptions for Apex Triggers](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps.md)

