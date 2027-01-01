---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeeb4ed26c77434ec822131dfa4db48848c3424cc15982b62630dde790aba60f
title: Start a Manual Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_starting_a_manual_task_232715.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_starting_a_manual_task_232715.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9564a710a77e1dfef8ee38169eb0af156c778a90056f22350bb2cd542c3a859b
description: To start a manual task, all you need to do is go to its manual queue and click Pick Up or Run. The manual task then goes from the Ready state to the Running state. If the manual task has an OmniScript associated with it, then the OmniScript launches when the task is started.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Start a Manual Task

To start a manual task, all you need to do is go to its manual queue and click **Pick Up** or **Run**. The manual task then goes from the Ready state to the Running state. If the manual task has an OmniScript associated with it, then the OmniScript launches when the task is started.

1. In Lightning Experience, click the App Launcher: ![app launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. In the search field, start typing Manual Queues, and then select **Manual Queues** from the list below.
    
    ![The search field showing the text "Manual Queues", with the Manual Queues option highlighted in the list below](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-manual-queues-applaunch.png)
3. In the **Manual Queues** list, click the manual queue that contains the manual task.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note From release Spring '22, the ​**Queue Items​** LWC component is available with improved UI and much of the same functionality as the older Manual Queue component. To use the newer component, add the ​**Queue Items​** component to your Manual Queue page layout because it's not there by default (see ​[Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5 "Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.")).
4. Do one of the following things:
    
    - If you're in the **Queue Items** section: In the manual task row, to the right of the section, click the drop-down arrow, and then select **Run**.
    
    ![In the Queue Items section, the drop-down arrow is highlighted, and the Run option is selected in the menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_queue_items_dropdwn.png)
    
    - Or, if you're in the **Manual Queue** section: In the **Action** column, in the manual task row, click **Pick Up**.
    
    ![In the Manual Queue section, in the Action column, the Pick Up option is highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_manualqueue_action_eg.png)​​

The manual task starts and the state changes from **Ready** to **Running**. If an OmniScript is associated with the manual task, the OmniScript launches. The "Assigned to User" field is updated to the current user.