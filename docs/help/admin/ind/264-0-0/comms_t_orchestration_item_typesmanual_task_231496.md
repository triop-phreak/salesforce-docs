---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68915f2912e0cd2ac47836910aeb014be766ee5d5b2aaebf834bcf944e65945
title: "Orchestration Item Types: Manual Task"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_orchestration_item_typesmanual_task_231496.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmanual_task_231496.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5d0d725e2bfcbfb96d69a9fcf81a30a7b1f05d95edec686f576a82c882edf8
description: A manual task is used when user input is needed at a particular place in the fulfillment flow, for example, an approval (like a credit check) or manual enrichment of data onto an order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Types: Manual Task

A manual task is used when user input is needed at a particular place in the fulfillment flow, for example, an approval (like a credit check) or manual enrichment of data onto an order.

When a manual task is reached, the task is placed in a queue and can be retrieved by a user for processing.

Each manual task can be created with a custom task execution URL, which can call an OmniScript or other interface to execute the manual task. When the manual task is marked complete, the fulfillment flow automatically moves to the subsequent tasks.

You can assign a manual task to a Salesforce queue. Enter the name of the Salesforce Queue in the **Salesforce Queue Name** field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task. See [Associate a Manual Task with a Salesforce Queue](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_manual_task_with_a_salesforce_queue_231513.htm&release=264.0.0&type=5 "You can assign a manual task to a Salesforce queue. Enter the API name of the Salesforce Queue in the Salesforce Queue Name field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task.")

- **[Associate a Manual Task with a Salesforce Queue](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_manual_task_with_a_salesforce_queue_231513.htm&release=264.0.0&type=5)**  
    You can assign a manual task to a Salesforce queue. Enter the API name of the Salesforce Queue in the **Salesforce Queue Name** field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task.
- **[Mapping of Salesforce Tasks to and from Manual Tasks](https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_of_salesforce_tasks_to_and_from_manual_tasks_231552.htm&release=264.0.0&type=5)**  
    Order Management can create a Salesforce task that syncs with a manual task. The fields, states, and ownership of those two types of tasks are different, so it's helpful to know how one task maps to the other.