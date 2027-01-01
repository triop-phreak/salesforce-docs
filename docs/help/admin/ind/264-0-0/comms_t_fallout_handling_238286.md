---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b055100253c8576be0f50c5e815ff7e6ea2dc85648deb9798752b218b714bdbb
title: Fallout Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_fallout_handling_238286.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_fallout_handling_238286.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e71c030b33259b952476b1fd8abf45e997b15e7a175e95ec644faace182292a
description: When configuring orchestration items, fulfillment designers have the opportunity to specify the queue that an error is sent to. This section provides details on the configuration of fallout handling.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Fallout Handling

When configuring orchestration items, fulfillment designers have the opportunity to specify the queue that an error is sent to. This section provides details on the configuration of fallout handling.

During fulfillment, orchestration items may experience errors in interacting with fulfillment systems through callouts (when performing calculations or lookups through auto-tasks or during manual task handling).

- **[Manual Queues for Fallout Handling](https://help.salesforce.com/s/articleView?id=ind.comms_t_manual_queues_for_fallout_handling_238290.htm&release=264.0.0&type=5)**  
    As a Fulfillment Designer, you can associate an error queue with an orchestration item when configuring orchestration items.
- **[Managing Fallout at Runtime](https://help.salesforce.com/s/articleView?id=ind.comms_t_managing_fallout_at_runtime_238327.htm&release=264.0.0&type=5)**  
    At runtime, tasks that have failed are shown in red. You can navigate into the queues associated with the tasks by clicking the task name. For orchestration items, locate the queue name associated with the task under the Manual Queues list.
- **[Delete the Resolve Fallout Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_delete_the_resolve_fallout_orchestration_item_definition_238339.htm&release=264.0.0&type=5)**  
    If a callout or autotask has failed before an order is canceled, OM moves that item to a Failed Discarded state, and adds a manual task to check for fallout. If you'd rather that OM didn't add that manual task, you can delete its definition from the relevant orchestration plan.