---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a395dbe6cef08b0af194750e2a2d3e1d99571c8fe02c6c1e9535c9c0afc46b48
title: Order Object Model Components for Submitting Queued Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_object_model_components_for_submitting_queued_orders_242342.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_object_model_components_for_submitting_queued_orders_242342.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cedd64f0ca622164bdefc4497fe490e8ba8c057be17c8b3ec016106404478eea
description: To track the catalog version, the order data model contains the Max Sync Delta Index field. This field is equal to the maximum index of Sync Delta Objects, if any. Otherwise, this field is empty.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Object Model Components for Submitting Queued Orders

To track the catalog version, the order data model contains the Max Sync Delta Index field. This field is equal to the maximum index of Sync Delta Objects, if any. Otherwise, this field is empty.

The order is only submitted to Order Management Plus if there are no Sync Delta Objects with an index less than Max Sync Delta Index, for example, sync has been performed at least to the Max Sync Delta Index point, or Max Sync Delta Index is empty.

Order object model components for submitting queued orders to the system are:

- FFStatus = Queued
- Field for Maximum Catalog Delta Object Index.
- Field for Processing Log to track submit failures.