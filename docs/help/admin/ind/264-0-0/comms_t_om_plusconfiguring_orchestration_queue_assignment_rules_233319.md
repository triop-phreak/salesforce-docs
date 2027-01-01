---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03d219517707b3b462dae0a5ae2ee95e009de7fe0cd439e1f94efc827ac873a7
title: "OM Plus: Configuring Orchestration Queue Assignment Rules"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plusconfiguring_orchestration_queue_assignment_rules_233319.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusconfiguring_orchestration_queue_assignment_rules_233319.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6245714a17ce56c8c03d97bfcf3b50652c2877df877c6aa33c54f616ad17dc9
description: You can use the Orchestration Queues page to define an attribute, such as VIP customer, on an order, account, or product that results in the order going to a priority queue.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Configuring Orchestration Queue Assignment Rules

You can use the Orchestration Queues page to define an attribute, such as VIP customer, on an order, account, or product that results in the order going to a priority queue.

Orchestration queues in Order Management Plus serve two purposes:

- Proper load balancing: You can put high priority customer orders in a separate queue, assigning different processing power in AWS for faster processing.
- You can have a custom worker processing certain orchestration items differently. For example, during pre-activation you can place all specific activation callouts into a different queue and assign a custom worker to this queue, so that callouts are aggregated into one call, making it a batch request.

Every orchestration item, be it a callout, auto task, etc., falls into one of the orchestration queues that defines which worker (a system component) is responsible for processing the item. In Order Management Plus you can put different orchestration items into different orchestration queues.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The **Orchestration Item Condition** field is reserved for future use. Don't put anything in there at all.