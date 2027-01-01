---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5fcf74903682f9f5e381e4e99fe6efa5e35cc7fea052d981dddd5e409e505e7
title: Trigger Flows Faster on Order Events with a REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_mktg_cloud_order_confirmation_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_order_confirmation_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2413601ed558f98e4ce28d167bd7da233372c3855f62bd19e1a565d057fb1731
description: Send transactional messages faster by calling a REST API that starts the flow directly. The new Order Return, Order Shipment, and Order Status Change events in the Event Library accept API calls with order data. Flows process order events in approximately 3 seconds instead of 7–10 minutes.
products:
  - Cross Cloud
release: "264"
---
# Trigger Flows Faster on Order Events with a REST API

Send transactional messages faster by calling a REST API that starts the flow directly. The new Order Return, Order Shipment, and Order Status Change events in the Event Library accept API calls with order data. Flows process order events in approximately 3 seconds instead of 7–10 minutes.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions.

**Why:** The Event Library includes a pre-built schema for hierarchical order data, so you can map nested line items in Flow Builder without building a custom event structure.

**How:** In Flow Builder, select the **Order Return**, **Order Shipment**, or **Order Status Change** event from the **Event Library**, for example to trigger a flow when an order is confirmed. Send POST requests with customer information, order details, and line items to trigger the flow.