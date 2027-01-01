---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70158c8edbe2db216ef160ba7a975604685f8d9e175682e76e0b9262f951af07
title: Deep Clone Source Orders in Activated Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_deep_clone_activated_source_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_deep_clone_activated_source_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e2d6b21e77929c4675d96ccb27b059c2ca29110ce1970bc761aa8b60f909b1
description: Use the deep clone invocable action to recreate activated source orders without manually rebuilding complex order structures. The cloned order maintains all line items, pricing overrides, and hierarchical relationships with its status set to Draft. Previously, deep cloning wasn’t available for source orders in activated status.
products:
  - Cross Cloud
release: "264"
---
# Deep Clone Source Orders in Activated Status

Use the deep clone invocable action to recreate activated source orders without manually rebuilding complex order structures. The cloned order maintains all line items, pricing overrides, and hierarchical relationships with its status set to Draft. Previously, deep cloning wasn’t available for source orders in activated status.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Invoke the deep clone capability by using the Clone Record invocable action in the CME managed package. Pass a JSON payload that defines objects, relationships, and processing mode. Use synchronous processing for smaller jobs and asynchronous processing for larger jobs.

#### See Also

- [Salesforce Help: _Implement Deep Cloning by Using Invocable Action_](https://help.salesforce.com/s/articleView?id=ind.comms_implement_quote_cloning_invocable_action.htm&language=en_US)