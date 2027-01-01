---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d41638a13e2e98f43f8ac739538701dd82d4ca85840ccca65dd72112200367c
title: Manual Queues and Manual Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_manual_queues_and_manual_tasks_232704.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_manual_queues_and_manual_tasks_232704.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8daeb4a8d81af784b34f4cc17cb9f9c1e4c461c4aef6de0428c02e38f832406f
description: Manual queues are created by administrators and contain manual tasks. When an order is processed, ​Industries Order Management​​ automatically creates instances of manual tasks and places them in a manual queue as defined by the orchestration item definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manual Queues and Manual Tasks

Manual queues are created by administrators and contain manual tasks. When an order is processed, ​Industries Order Management​​ automatically creates instances of manual tasks and places them in a manual queue as defined by the orchestration item definition.

Once the manual task is in a manual queue, users can process and work with tasks. For example, users can retry failed orchestration items, start manual tasks, reassign tasks to different users, or move tasks to another queue. You can also work with Salesforce tasks instead of manual tasks (see [Associate a Manual Task with a Salesforce Queue](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_manual_task_with_a_salesforce_queue_231513.htm&release=264.0.0&type=5 "You can assign a manual task to a Salesforce queue. Enter the API name of the Salesforce Queue in the Salesforce Queue Name field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task.")).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note Unlike orchestration queues, manual queues are not installed as part of the installed package.

For more information about manual tasks, see [Orchestration Item Types: Manual Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmanual_task_231496.htm&release=264.0.0&type=5 "A manual task is used when user input is needed at a particular place in the fulfillment flow, for example, an approval (like a credit check) or manual enrichment of data onto an order.").

- **[Start a Manual Task](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_starting_a_manual_task_232715.htm&release=264.0.0&type=5)**  
    To start a manual task, all you need to do is go to its manual queue and click **Pick Up** or **Run**. The manual task then goes from the Ready state to the Running state. If the manual task has an OmniScript associated with it, then the OmniScript launches when the task is started.
- **[Queue Types](https://help.salesforce.com/s/articleView?id=ind.comms_t_queue_types_233153.htm&release=264.0.0&type=5)**  
    There are three queue types that determine the algorithm for distributing tasks to users and queues: Attributes-Based, Round Robin, and Least Loaded. Choose a queue type when defining manual queues and manual tasks.
- **[Assigning, Filtering, Sorting, and Retrying Items in a Manual Queue](https://help.salesforce.com/s/articleView?id=ind.comms_t_assigningfilteringsortingand_retrying_items_in_a_manual_queue_232747.htm&release=264.0.0&type=5)**  
    In Industries Order Management, you can assign, complete, retry, or clear tasks one-at-a-time or in bulk.
- **[Attributes-Based Queues](https://help.salesforce.com/s/articleView?id=ind.comms_t_attributes_based_queues_233199.htm&release=264.0.0&type=5)**  
    Attributes-based queues allow you to set up rules that determine how tasks are assigned.
- **[Queue Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.comms_t_queue_assignment_rules_233245.htm&release=264.0.0&type=5)**  
    As a Fulfillment Designer, you can configure rules to automatically assign tasks to a specific team or user in a designated work group. This enables certain orchestration items to have priority over others, based on orchestration queue assignment rules.
- **[Add a Member to, or Remove one from, a Manual Queue](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_member_toor_remove_one_froma_manual_queue_232978.htm&release=264.0.0&type=5)**  
    To manage the members associated with a manual queue, press the **Add Member** or **Remove Member** button on the Manual Queues page.
- **[Manual Queue Displayed Fields](https://help.salesforce.com/s/articleView?id=ind.comms_t_manual_queue_displayed_fields_233182.htm&release=264.0.0&type=5)**  
    You can use the **Displayed Fields** option in manual queues to specify which fields appear for orchestration items when shown in a particular manual queue. You must specify the API names of the fields in this list so they appear at runtime.
- **[Using an OmniScript in a Manual Task](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_using_an_omniscript_in_a_manual_task_233024.htm&release=264.0.0&type=5)**  
    Fulfillment Designers can create OmniScripts to provide guided interfaces for users that manage manual tasks in the fulfillment flow.
- **[OM Plus: Configuring Orchestration Queue Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusconfiguring_orchestration_queue_assignment_rules_233319.htm&release=264.0.0&type=5)**  
    You can use the Orchestration Queues page to define an attribute, such as VIP customer, on an order, account, or product that results in the order going to a priority queue.