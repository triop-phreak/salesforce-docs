---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a580dc800f9a48daa6c8fd0b9c42743fe91aabaca5f076eab7437755d1e141b7
title: Apex Trigger Repartitioning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-repartition.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-repartition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c03646fdf66a025b43f780d87667840dfc9180a76e96bef2d5aac761aecd4ee
products:
  - Salesforce Platform
---

# Apex Trigger Repartitioning

To repartition an Apex trigger that is already configured with parallel subscriptions, update the existing PlatformEventSubscriberConfig in Tooling API or Metadata API.

After a trigger's parallel subscription configuration is modified, new partitions are created. The system keeps the old partitions until it finishes processing the remaining events in those partitions. After all the events are processed, the old partitions are deleted and only the new partitions run.

To update PlatformEventSubscriberConfig in Tooling API, make a PATCH request to this URI with the record ID appended:

```nolang
/services/data/v68.0/tooling/sobjects/PlatformEventSubscriberConfig/record_ID
```

For information about the request body to send for PlatformEventSubscriberConfig, see [Configure Parallel Subscriptions for an Apex Trigger](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-task.md).

In Metadata API, you can redeploy the PlatformEventSubscriberConfig component by using the same developer name and different values.

**note:** No new repartitioning can start while another one is in progress. Sometimes, after repartitioning is initiated, it can take longer for the system to finish processing events in the old partitions and delete those partitions while new partitions are processing new events. What can cause the delay in event processing in the old partitions is when event processing in the Apex trigger is slow and a large volume of events is published. Another cause for this behavior is that partitioning depends on event-publish activity in the event bus, which is shared with other Salesforce orgs. If there’s no publish activity from any org, the old partitions don't process events and become stagnant. However, this case is rare because it’s unlikely that no org publishes platform events for an extended time period.

