---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e19c7bd1f66c3d1bd7a44d7d61a19a586545903523c93ff9a1881afefe59918
title: B2C Commerce Event Types Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_types_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 016db9d86bf7c38c6460800af9200c71136fe84b5e0b6466f642676aed285c02
description: Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Event Types Reference

Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.

The B2C Commerce eventing framework supports replication events, a shopper registered event, and an order placed event. Custom events that you declare in a cartridge are documented separately in [Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5 "Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors."). Use this table to find a platform event, and then go to the linked page for its payload reference.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

| Event ID | Family | Available in | Details |
| --- | --- | --- | --- |
| `sf.cc.replication.completed` | Process-level replication | 26.6 | [Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5 "Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.") |
| `sf.cc.replication.failed` | Process-level replication | 26.6 | [Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5 "Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.") |
| `sf.cc.replication.granular.completed` | Granular replication | 26.7 | [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.") |
| `sf.cc.replication.granular.failed` | Granular replication | 26.7 | [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.") |
| `sf.cc.replication.granular.incomplete` | Granular replication | 26.7 | [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.") |
| `sf.cc.shopper.registered` | Shopper | 26.7 | [Shopper Registered Event](https://help.salesforce.com/s/articleView?id=cc.b2c_event_shopper_registered.htm&release=264.0.0&type=5 "B2C Commerce fires a shopper registered event when a new customer profile is successfully created and committed. This event contains core customer information needed by external systems. Unlike replication events, which operate at the organization level, the shopper registered event is site-specific, so you can register and route it independently for each site.") |
| `sf.cc.order.placed` | Order | 26.10 | [Order Placed Event](https://help.salesforce.com/s/articleView?id=cc.b2c_event_order_placed.htm&release=264.0.0&type=5 "When order placed eventing is enabled, B2C Commerce fires the order placed event after placement commits and delivers the current Admin Orders API order as the webhook body.") |

## Shared references

These pages apply to multiple B2C Commerce event types.

- [Common HTTP Headers](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")— the standard `x-sf-cc-*` headers included with every event.
- [Replication Group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5 "Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.")— the organization, site, and repository group identifiers used in replication event payloads.
- [Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5 "Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.")— the `errorState` values reported by failed process-level replication events.

#### See Also

- [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.")
- [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")