---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c3674bfb7660f025f14aadf8260ab3c808a60a946f089c5fd601362192ff879
title: "OM Plus: Managing System Instances"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plusmanaging_system_instances_237208.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusmanaging_system_instances_237208.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7456f57cbbe4efaab45c267405d8ab520937ac9e7165640fc039f7eafb6a962
description: As a Fulfillment Operator, you can manually place a fulfillment system in maintenance mode when the system is not functioning as expected, or when you need to perform maintenance on the fulfillment system.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Managing System Instances

As a Fulfillment Operator, you can manually place a fulfillment system in maintenance mode when the system is not functioning as expected, or when you need to perform maintenance on the fulfillment system.

When a fulfillment system is placed in maintenance mode Order Management queues all requests to this fulfillment system until you bring this system back online. No requests are lost. When a connection is manually reestablished, the backlog of requests is processed.

To accomplish this, Order Management Plus makes use of a System Instance. System Instance holds the system-specific connection settings, such as URLs, ports, and hosts, along with the status: UP or DOWN. This makes the system configuration more portable across environments, such as development, testing, SIT, UAT, pre-production, and production, while keeping the environment-dependent settings, such as hosts, ports, and credentials.

**System Instances**

![A chart showing the flow of system instances](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_system_instance_diagram.png)

Since the System Instance is not part of the product catalog and has no Salesforce counterpart, you access it through the OM Plus Administration page, where you need to navigate to System Instances and find the relevant system instance. System Instance has a state value, which can be Up or Down.

If you want to reprocess all the existing orchestration items that were put on hold, use the System UP and Unhold Orchestration Items button. Batches of 10,000 orchestration items are processed at once.