---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f938448caf0b63369f10373b2bfa9549a4a8a45fdf47c9677af48aac786e6df1
title: Workflow for amending an order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_workflow_for_amending_an_order_233627.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_workflow_for_amending_an_order_233627.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 154267025d2b8cc9f6a5c656dfdd4679ba654ceef0830badaf4aaf49f90d703f
description: "When a fulfillment operator clicks the Amend button on an order, the following things happen:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Workflow for amending an order

When a fulfillment operator clicks the Amend button on an order, the following things happen:

1. Order Management freezes the order. By default, items that are running continue to run. You can change this setting: See [In-Flight Amendment: Changing the Default Behavior of a Running Order Item](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendmentchanging_the_default_behavior_of_a_running_orderitem_234637.htm&release=264.0.0&type=5 "You can change the default behavior of a running order item so that it is frozen when an order is canceled or being otherwise amended. The default behavior is that it keeps running.")
2. A supplemental order is created, and the fulfillment operator amends it as necessary, then submits it.
3. Order Management compares the supplemental order to the original order. If any proposed amended item has already reached PONR, then the amendment is rejected.
4. If the proposed amended items are accepted, then a new decomposition is created, with supplemental actions compensating for the original actions.
5. The orchestration plan is updated.
6. The amendments are made. The fulfillment status of the original order is marked **Superseded**.