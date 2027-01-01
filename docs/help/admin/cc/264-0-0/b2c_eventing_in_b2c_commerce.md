---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a232cc587a8d5caa7fee168bc7d483656f97f5a61ae56f76f89c756e16eec17c
title: Eventing in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_eventing_in_b2c_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_eventing_in_b2c_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb302b65739ea6dd328ebce14838efd349f0ab4776241e96dfb179be8c6bf9c8
description: Eventing sends notifications from B2C Commerce to the destinations that you configure when platform or custom events occur. Learn what eventing does, which event types it supports, and how connectors deliver events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Eventing in B2C Commerce

Eventing sends notifications from B2C Commerce to the destinations that you configure when platform or custom events occur. Learn what eventing does, which event types it supports, and how connectors deliver events.

## What Eventing Does and When to Use It

Eventing provides notifications when specific changes occur in B2C Commerce. Use these notifications to trigger business processes in external systems. Examples include invalidating cache outside the platform, syncing data to external search or order systems, and running downstream order or marketing workflows. It helps keep storefronts accurate, reduces manual tracking of when platform operations complete, and decouples your business logic from platform operations. This is especially useful for hybrid or headless storefront implementations. Eventing is intended for customer developers and merchandisers who react to platform events.

Eventing supports two main use cases: notifying your own systems (or external services) when data or processing events occur in B2C Commerce, and notifying other Commerce services. B2C Commerce delivers events only to destinations that you configure. There's no separate event bus. B2C Commerce routes events directly to your configured connectors (such as webhooks) from within the platform.

You turn on the event types that you care about for your tenant and then configure one or more connectors, for example, a webhook URL, in Business Manager. When an enabled event occurs, B2C Commerce sends it asynchronously to each configured connector. Only enabled event types are sent, and only to the connectors that you set up. If you don't configure any connector for an event type, no notifications are sent for that type.

## Event Types

**Event types**: The framework supports platform events and custom events. Platform events cover replication processing, shopper registration, and order placement. You can also declare custom events in a cartridge and send them from script. For the catalog of platform events, their HTTP headers, payload fields, and example payloads, see [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event."). For custom events, see [Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5 "Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.").

## Connectors and Delivery

**Connectors**: Connectors are the destinations to which B2C Commerce sends event notifications (for example, an HTTP webhook to a URL you provide). Delivery is asynchronous via an internal event-dispatch component in near real time. Delivery is best-effort. If a connector doesn't accept an event, B2C Commerce retries the delivery. Authentication and security controls govern access to events. The current design uses a push model: B2C Commerce initiates the HTTP request to your endpoint. Confirm that your endpoint returns a successful response (for example, HTTP 200) when you've accepted and processed the event. For more information about the B2C Commerce Connector, see [B2C Commerce Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_commerce_cloud_connector.htm&type=5&language=en_US).

To create connectors and map events to them, see [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.").

- **[Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5)**  
    Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.
- **[B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5)**  
    Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.
- **[Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5)**  
    Every B2C Commerce event includes the same set of standard `x-sf-cc-*` headers, so your connector can identify and correlate events consistently regardless of the event type.
- **[Process-Level Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5)**  
    Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.
- **[Replication Group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5)**  
    Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.
- **[Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5)**  
    Failed B2C Commerce process-level replication events (`sf.cc.replication.failed`) include an `errorState` field with a machine-readable code that identifies the failure.
- **[Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5)**  
    B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.
- **[Shopper Registered Event](https://help.salesforce.com/s/articleView?id=cc.b2c_event_shopper_registered.htm&release=264.0.0&type=5)**  
    B2C Commerce fires a shopper registered event when a new customer profile is successfully created and committed. This event contains core customer information needed by external systems. Unlike replication events, which operate at the organization level, the shopper registered event is site-specific, so you can register and route it independently for each site.
- **[Order Placed Event](https://help.salesforce.com/s/articleView?id=cc.b2c_event_order_placed.htm&release=264.0.0&type=5)**  
    When order placed eventing is enabled, B2C Commerce fires the order placed event after placement commits and delivers the current Admin Orders API order as the webhook body.
- **[Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5)**  
    Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.
- **[Custom Event Limits and Error Behavior](https://help.salesforce.com/s/articleView?id=cc.b2c_custom_event_limits_and_error_behavior.htm&release=264.0.0&type=5)**  
    Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.