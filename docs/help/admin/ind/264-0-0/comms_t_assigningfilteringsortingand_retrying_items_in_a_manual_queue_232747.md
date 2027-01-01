---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec515618f76c1d5ea2a6207832a70f8eafcad65d12953f905bc59cc76cf45c3
title: Assigning, Filtering, Sorting, and Retrying Items in a Manual Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_assigningfilteringsortingand_retrying_items_in_a_manual_queue_232747.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_assigningfilteringsortingand_retrying_items_in_a_manual_queue_232747.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c7ff3cb52e79d7f13b77c3caf6fb52e7638beba65f4c8f411b5cc93d522a698
description: In Industries Order Management, you can assign, complete, retry, or clear tasks one-at-a-time or in bulk.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assigning, Filtering, Sorting, and Retrying Items in a Manual Queue

In Industries Order Management, you can assign, complete, retry, or clear tasks one-at-a-time or in bulk.

1. From All Tabs, click Manual Queues.
2. Select a manual queue. The Manual Queue Details page appears with the items in the queue.
    
    ![Manual Queue example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__list_man__queue.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    From release Spring '22, the **Queue Items** LWC component is available with improved UI and much of the same functionality as the older Manual Queue component. To use the newer component, add the **Queue Items** component to your Manual Queue page layout because it's not there by default (see [Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5 "Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.")).
3. Click the check boxes beside the items you want to assign, complete or clear.
4. If you've set up a filter in the **Filter Fields** section of the page, then the **Filter** button appears. You can click it to filter the results that appear in the list. See [Displaying Custom Columns and Configuring Filterable Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_t_displaying_custom_columns_and_configuring_filterable_attributes_232871.htm&release=264.0.0&type=5 "Industries Order Management gives you the ability to configure the display columns in the Manual Queues page for manual tasks and fallout tasks. This lets you see the error code for each fallout task.")
5. Click one of the following buttons across the top row. The button applies to those items that you checked in the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Some of the buttons have a little down arrow next to them. Click it to see two options that affect all the records in the list, regardless of whether they're checked. (If you've filtered the list, then these options apply only to those items that appear in the filtered list.)
    
    **Apply to all items**: The button affects every item in the list (not just the ones that you checked).
    
    **Apply to first records**: You'll be asked how many records to apply the process to. The button affects the number of records you choose, regardless of whether you had checked them.
    
    - **Filter**: If you haven't set up a filter for the queue, then this button doesn't appear. Otherwise, click it to filter by the criteria that's in the Filter Fields part of the Queue Details.
    - **Clear User Assignment**—Clear the assigned user, so that no one is assigned to the item, and set the state to ready.
    - **Retry**—Retry multiple failed auto task orchestration items. Once completed, the retried items are removed from the list of orchestration items in the Error Queue. When you view the orchestration plan, the items that were completed after retry appear in the completed state and the processing log indicate that the items were retried and completed.
        
        If you retry an orchestration item that is in the **Skipped** state, you receive an error message, because skipped items cannot be retried when the plan is in progress.
    - **Complete**—When you look at the orchestration plan again, the tasks you completed appear in green boxes.
    - **Assign to Me**—Assign the selected tasks to yourself
    - **Assign to User**—Assign tasks to a specific user
    - **Assign to Queue**—Re-assign or move tasks from one user’s queue to another user’s queue

- **[Bulk Operations](https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_operations_232824.htm&release=264.0.0&type=5)**  
    You can filter records in a manual queue, then apply a bulk operation, such as **Complete**, **Retry**, or **Re-assign**, without waiting for all the records to load on the screen and without having to scroll through all the records. This is especially useful if you have a large number of records that would take time to load on the UI.
- **[Displaying Custom Columns and Configuring Filterable Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_t_displaying_custom_columns_and_configuring_filterable_attributes_232871.htm&release=264.0.0&type=5)**  
    Industries Order Management gives you the ability to configure the display columns in the Manual Queues page for manual tasks and fallout tasks. This lets you see the error code for each fallout task.