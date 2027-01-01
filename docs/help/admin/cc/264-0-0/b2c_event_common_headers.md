---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c709028581e734f41d7610ebf15f7b9be0bf73844d06d2142713a1164d64f63
title: Common HTTP Headers for B2C Commerce Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_common_headers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40ddae9a83a725f18d50e1652cbf42aaed91c4905ef7ee9d9b564c76e2d30335
description: Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Common HTTP Headers for B2C Commerce Events

Every B2C Commerce event includes the same set of standard `x-sf-cc-*` headers, so your connector can identify and correlate events consistently regardless of the event type.

B2C Commerce events include these HTTP headers.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

| Header | Description | Example |
| --- | --- | --- |
| `x-sf-cc-timestamp` | ISO-8601 timestamp when the event was generated | `2026-03-11T13:31:13.755934395Z` |
| `x-sf-cc-instance-id` | Instance identifier (lowercase) | `zzzz_prd` |
| `x-sf-cc-site-id` | Site identifier (empty for organization-level operations) | `RefArch` or `""` |
| `x-sf-cc-correlation-id` | Correlation ID for tracking across systems | `550e8400-e29b-41d4-a716-446655440000` |
| `x-sf-cc-event-id` | Event type identifier. When the body includes `eventType`, the header matches that field. | `sf.cc.replication.completed` |

## Notes

- All timestamps use ISO-8601 format with timezone indicator.
- B2C Commerce normalizes instance IDs to lowercase.
- Site ID is empty for organization-level operations (such as process-level replication, which runs at the organization level).
- `x-sf-cc-event-id` identifies the event type. It isn't a unique ID for one delivery. Events whose body has no `eventType` field, such as order placed, still send the event type in this header.

#### See Also

- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")
- [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.")