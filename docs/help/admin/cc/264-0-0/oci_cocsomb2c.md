---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff9efd7a619e433c4e436dc6656927d8d34b0dabd8bae5cc906226b66223db20
title: View Orders Captured During Omnichannel Inventory Downtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/oci_cocsomb2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.oci_cocsomb2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1bdcab7c186ac662ad740b84bab4d0de56cc1d432b563e35d45f9dee6e761fb
description: To monitor the progress after reconciliation, view and track the B2C Commerce Continuous Order Capture orders captured during the Omnichannel Inventory offline mode.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# View Orders Captured During Omnichannel Inventory Downtime

To monitor the progress after reconciliation, view and track the B2C Commerce Continuous Order Capture orders captured during the Omnichannel Inventory offline mode.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then go to **Business Manager** | **Ordering** | **Orders**.
2. Click the **Advanced Search** tab.
3. Set the Integration State filter to **Reservation Missing**.
4. To view the history, click an order and then click the **History** tab.

Orders with the prefix `Continuous Order Capture` indicate offline, reserved, and partial or failed orders.

#### See Also

- [B2C Commerce Continuous Order Capture for Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=cc.oci_continuousordercapture.htm&release=264.0.0&type=5 "Turn on Continuous Order Capture to accept customer orders and maintain business continuity even if connectivity to Omnichannel Inventory is lost. When the service is unavailable, Continuous Order Capture automatically transitions to an offline mode and accepts transactions without immediate inventory reservations. By independently reconciling pending reservations and providing real-time recovery alerts, this feature protects your storefront from downtime while minimizing overselling risks.")