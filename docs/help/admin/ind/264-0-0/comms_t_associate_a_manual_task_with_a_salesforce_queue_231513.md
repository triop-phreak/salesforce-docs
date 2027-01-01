---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84181f5e21904e6ad501c6014f0de51021ce2815d37eff779aedd843e5eb0e83
title: Associate a Manual Task with a Salesforce Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_associate_a_manual_task_with_a_salesforce_queue_231513.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_manual_task_with_a_salesforce_queue_231513.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ab3394ae4b588bf978390c7a2dd0d3ecbc4083bf785d4dcdd256a5a560572c4
description: You can assign a manual task to a Salesforce queue. Enter the API name of the Salesforce Queue in the Salesforce Queue Name field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate a Manual Task with a Salesforce Queue

You can assign a manual task to a Salesforce queue. Enter the API name of the Salesforce Queue in the **Salesforce Queue Name** field on the Orchestration Item Definition window. The Salesforce queue is synced at all times with the task.

When you create a manual task definition, you associate it with a manual queue. But if you prefer to use a Salesforce queue instead, or use both, you can do so by adding the name of the queue to the definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The **Salesforce Queue Name** field is available in Summer '22 and more recent. If it doesn't appear on the layout in a release that it's available it, you can add it. See [Edit Page Layouts for Custom Objects](https://help.salesforce.com/s/articleview?id=sf.accessing_layout_custom.htm&type=5)

Some details about how it works are listed here:

- When an instance of the manual task is created and is ready to be executed, a Salesforce task is added to the Salesforce queue. (If the Salesforce Queue Name that you added doesn't match an existing Salesforce queue, then we let you know in the Execution Log of the manual task.)
- When a Salesforce task is first created, the following fields are populated. These values change as the manual task progresses, since the manual task and the Salesforce task are synched.
    
    - Subject (the name of the manual task)
    - Description (the same as the Subject: the name of the manual task)
    - WhatId (the ID of the manual task)
    - Status (the status begins as **Not Started**. But it's synched to the manual task, so is updated as the manual task changes)
    - Priority (the priority begins as **Normal**)
    - Owner (the Salesforce queue)
- The due date of the task is only synched one way: from the manual task to the Salesforce task.
- The fields on the Salesforce task are different from those on the manual task, so it's important to understand how updates to one are synched to the other. See [Mapping of Salesforce Tasks to and from Manual Tasks](https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_of_salesforce_tasks_to_and_from_manual_tasks_231552.htm&release=264.0.0&type=5 "Order Management can create a Salesforce task that syncs with a manual task. The fields, states, and ownership of those two types of tasks are different, so it's helpful to know how one task maps to the other.")
- Salesforce tasks are owned by either a user or a queue, whereas manual tasks can be owned by BOTH a user and a queue. To see how manual tasks and Salesforce tasks sync the owner, see [Mapping of Salesforce Tasks to and from Manual Tasks](https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_of_salesforce_tasks_to_and_from_manual_tasks_231552.htm&release=264.0.0&type=5 "Order Management can create a Salesforce task that syncs with a manual task. The fields, states, and ownership of those two types of tasks are different, so it's helpful to know how one task maps to the other.")