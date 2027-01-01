---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 562080d6d4578e93393d37cd39fd417eac09795f397860bc316591dbb7da6781
title: Pub/Sub API and Event Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/allocations.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49ed8e2a33b8ebc6d27bb2e492b34a3ec9caa8a1a3630824cb6cc7e1bbe7ceee
products:
  - Salesforce Platform
---
# Pub/Sub API and Event Allocations

Check out allocations for Pub/Sub API, including the event message size, how many events you can publish and request, and how many events can be delivered to subscribers.

## Publish and PublishStream RPC Method Allocations

Check out allocations related to event publishing.

### Event Message Size in a PublishRequest

We recommend that the total size of a batch of events in a PublishRequest doesn’t exceed 3 MB. The 3-MB recommendation is below the gRPC 4-MB limit and ensures optimal performance. If your PublishRequest exceeds 4 MB, the publish call fails with this gRPC error, and the server closes the stream.

```
Status{code=UNAVAILABLE, description=upstream connect error or disconnect/reset before headers. reset reason: remote reset, cause=null}
```

Each event message in a batch in a PublishRequest has a maximum size of 1 MB. If you publish a batch of events containing an event larger than 1 MB, the PublishResult of that event contains an error, and the event can’t be published. Each event in the batch has its own PublishResult, so it can still be published if there are no errors.

### Number of Events in a Publish Request

We recommend that you send no more than 200 events in one publish request for best performance results.

### Platform Event Publishing Allocation

Platform events are subject to an hourly publishing allocation. For more information, see [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) in the _Platform Events Developer Guide_.

## Subscribe and ManagedSubscribe (Beta) RPC Allocations

Check out allocations related to event subscription.

### Number of Events Requested in a Subscribe and ManagedSubscribe (Beta) Call

The maximum number of events that can be requested across all FetchRequests or ManagedFetchRequests in a Subscribe or ManagedSubscribe call, respectively, is 100. If a client requests more than 100 events, the server considers the number of requested events to be 100. The client sets the number of events to request in the `num_requested` field of the FetchRequest or ManagedFetchRequest. The server adjusts the total number of requested events based on the requested events sent in one or more requests and how many events were already delivered.

### Number of Managed Subscriptions (Beta)

The maximum number of unique managed subscriptions that can be created per Salesforce org is 200.

## Event Delivery Allocations for Platform Events and Change Data Capture

When you subscribe with the Pub/Sub API, the event delivery allocations for platform events, change data capture events, and real-time event monitoring events apply. For more information, see the documentation for each event type.

- _Platform Events Developer Guide_: [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm)
- _Change Data Capture Developer Guide_: [Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm)
- _Salesforce Help_: [Real-Time Event Monitoring Data Streaming](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_streaming.htm&type=5)

## Concurrent RPC Stream Limit for an HTTP/2 Connection

A gRPC channel can have a maximum of 1,000 concurrent streams on an underlying HTTP/2 connection. Concurrent streams are RPC calls that are made on the same gRPC channel and that are active at the same time. For example, if a client uses one gRPC channel and makes 1,000 RPC requests on that channel concurrently, such as `GetTopic` and `Subscribe` requests and others, the client hits the concurrent stream limit. After the limit is reached, additional RPCs are queued in the client and must wait for active RPCs to finish before they’re sent.

For more information and for a workaround, see [Performance Best Practices](https://grpc.io/docs/guides/performance/) in the gRPC documentation.

**note:** Using a large number of concurrent streams on the same channel can slow down overall request throughput. For example, if a client has a high event publishing volume going through the same gRPC channel that is shared with many other RPC requests, the contention on the same gRPC channel can cause lower throughput. We recommend that you understand the tradeoffs of having many concurrent requests and their effect on performance. You can perform your own performance testing based on your individual workloads.
