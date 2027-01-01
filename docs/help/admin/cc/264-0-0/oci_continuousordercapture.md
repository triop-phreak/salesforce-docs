---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff01175cef7d95822413331670b1116db71de3c0fd24268b6ee0bff363ba6742
title: B2C Commerce Continuous Order Capture for Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/oci_continuousordercapture.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.oci_continuousordercapture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094a3975e7e51dfacd01818be1f6dbdfea93294beef071f29a16ae5b7a73d0f3
description: Turn on Continuous Order Capture to accept customer orders and maintain business continuity even if connectivity to Omnichannel Inventory is lost. When the service is unavailable, Continuous Order Capture automatically transitions to an offline mode and accepts transactions without immediate inventory reservations. By independently reconciling pending reservations and providing real-time recovery alerts, this feature protects your storefront from downtime while minimizing overselling risks.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Continuous Order Capture for Omnichannel Inventory

Turn on Continuous Order Capture to accept customer orders and maintain business continuity even if connectivity to Omnichannel Inventory is lost. When the service is unavailable, Continuous Order Capture automatically transitions to an offline mode and accepts transactions without immediate inventory reservations. By independently reconciling pending reservations and providing real-time recovery alerts, this feature protects your storefront from downtime while minimizing overselling risks.

Continuous Order Capture provides real-time monitoring of Omnichannel Inventory services. If a disruption occurs, the system maintains continuity through these steps:

- Automatically switches to offline mode and accepts orders based on the last known inventory data.
- Reduces the Available-To-Order (ATO) value after each order to prevent overselling.
- Marks orders as Reservation Missing. A background job processes the offline orders, reserves inventory, reports any overselling, and removes the Reservation Missing state when successful.
- For systems configured with Salesforce Order Management, B2C Commerce holds orders from flowing to Salesforce Order Management until Omnichannel Inventory recovers and inventory is reconciled.

#### See Also

- [Enable Continuous Order Capture for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.oci_enablecoc.htm&release=264.0.0&type=5 "To maintain business continuity, accept orders during Omnichannel Inventory service interruptions. Enabling this feature makes sure of uninterrupted sales but requires accepting the risk of potential overselling while Omnichannel Inventory for B2C Commerce is offline.")