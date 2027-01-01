---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a5bedad660beb165bcfdead3b94492118302a92da2331d53019a4b9eb1f23a
title: Create a Queue for Items in a Jeopardy State
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_queue_for_items_in_a_jeopardy_state_238625.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_queue_for_items_in_a_jeopardy_state_238625.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 374201ae3c2cb3be5240d9be2450a1217449236130b0b7df83c61d3bc1ff29e1
description: Create a Salesforce queue to contain cases for orders that are in jeopardy of missing their requested completion date. You can then monitor this queue to find items that might be falling behind.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Queue for Items in a Jeopardy State

Create a Salesforce queue to contain cases for orders that are in jeopardy of missing their requested completion date. You can then monitor this queue to find items that might be falling behind.

When you set up an order, you can set a requested completion date to show when you expect the item to finish. If OM finds that date to be in jeopardy, it can let you know by adding the item to a special queue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

After setting up the queue, you must configure the appropriate custom setting so that when an order is in jeopardy, a record is made and sent to the queue. See [Create a Queue for Items in a Jeopardy State](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_queue_for_items_in_a_jeopardy_state_238625.htm&release=264.0.0&type=5 "Create a Salesforce queue to contain cases for orders that are in jeopardy of missing their requested completion date. You can then monitor this queue to find items that might be falling behind.")

To create a queue for items in a jeopardy state, follow these steps:

1. In the upper right of the screen, click the gear icon, then select **Setup** from the list.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the Search field, type queues, and then select **Queues** from the list.
    
    ![The search field with Queues in the results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_search_queues.png)
3. In the Queues window, click **New** to open the New Queues window.
4. In the **Label** and **Queue Name** fields, paste the following string: DefaultJeopardyNotificationQueue
    
    ![The Queue Edit screen, highlighting the Label and Queue Name fields, as well as the Case object and the Add button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_jeopardy_queue.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    You don't have to use the suggested values for these fields. You can use any unique values that you like, but whatever you put in the **Queue Name** field here must match exactly what you put in the **Value** field when configuring the **JeopardyNotificationQueueName** custom setting. For instructions on configuring that custom setting, see [Create a Queue for Items in a Jeopardy State](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_queue_for_items_in_a_jeopardy_state_238625.htm&release=264.0.0&type=5 "Create a Salesforce queue to contain cases for orders that are in jeopardy of missing their requested completion date. You can then monitor this queue to find items that might be falling behind.")
5. In the Supported Objects window, in the Available Objects pane, select **Case**, then click **Add**. The Case object moves from the Available Objects pane to the Selected Objects pane.
6. Click **Save** to save the new queue.

The queue is created and ready to contain items that are in jeopardy.

[Configure the JeopardyNotificationQueueName Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_the_jeopardynotificationqueuename_custom_setting_238543.htm&release=264.0.0&type=5 "You can configure Order Management to send a case to a Salesforce queue when an order is in jeopardy of missing its requested completion date. Configure the JeopardyNotificationQueueName custom setting to point to that queue.")