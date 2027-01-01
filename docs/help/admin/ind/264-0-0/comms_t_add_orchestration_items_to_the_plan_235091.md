---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 518f2b051f5667b0813b91c664a5ee431fd7b82e215b3523fab79c600def748f
title: Add Orchestration Items to the Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_orchestration_items_to_the_plan_235091.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_orchestration_items_to_the_plan_235091.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 696a9f07023c2fc612cddd2c43fc0c1b287df2d76080c41d692bdf1e32a3bd4c
description: After you create an orchestration plan definition, you can add items to it.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Orchestration Items to the Plan

After you create an orchestration plan definition, you can add items to it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

In Order Management Plus, if you set **Record Type of new record** to Push Event, then specify the following:

- Error Queue: Specifies the manual queue to which to send this task if a failure occurs.
- Timeout: Prevents the orchestration item from waiting indefinitely if Order Management loses communication with the external system

1. Create the first task, which is **Start Order**:
    1. In the **Orchestration Item Definitions** section, click the **New Orchestration Item Definition** button.
    2. From the **Record Type of new record** pick list, select **Milestone**. A record type of milestone means that during the fulfillment process at runtime, once all the prerequisite items are complete, the item automatically executes.
    3. Click **Continue**.
    4. In the Orchestration Item Definition Name field, enter Start Order.
    5. In the Scope field, enter Swimlane.
    6. Click **Save and New**.
2. Create the second task, which is an item that requires manual input before it is triggered:
    1. From the **Record Type of new record** pick list, select Manual Task. A record type of manual task means that the task requires manual input before the workflow can progress.
    2. Click **Continue**.
    3. In the **Information** section, from the **Record Type of new record** picklist, select Manual Task. A record type of manual task means that the task requires manual.
    4. Click **Continue**.
    5. From the **Record Type of new record** pick list, select Manual Task. A record type of manual task means that the task requires manual input before the workflow can progress.
    6. Click **Continue**.
    7. In the **Information** section, enter the values in the following steps.
    8. In the Orchestration Item Definition Name field, enter Manual Check.
    9. In the Scope field, enter Swimlane.
    10. Select or clear the Skip Branch option. If you select it and specify the logic that triggers the skip using the condition editor, the task is never instantiated at runtime and the rest of the tasks in the associated branch are skipped until the next join. If you don't see the "Skip Branch" option on the editor, edit the layout and add it.
    11. In the Manual Queue field, enter Credit Validation.
    12. Click **Save and New**.
3. Create the third task – complete order
    1. From the **Record Type of new record** pick list, select Milestone.
    2. Click **Continue**.
    3. In the Information section, in Orchestration Item Definition Name, enter any name.
    4. In the Scope field, enter Swimlane.