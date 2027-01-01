---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd82f2cb0f19d5d3fef58f090d30311d642a5bea74a49c11c67cfdc07bef7909
title: Launch an OmniScript from the Manual Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_launch_an_omniscript_from_the_manual_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_the_manual_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb84b9198107da5e70f0376d2305595572c023938079f761e78de948a5d2a652
description: In a manual queue, "Run" or "Pick up" the manual task to launch its associated OmniScript.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Launch an OmniScript from the Manual Queue

In a manual queue, "Run" or "Pick up" the manual task to launch its associated OmniScript.

1. In Lightning Experience, click the App Launcher: ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. In the search field, start typing Manual Queues, and then select **Manual Queues** from the list below.
    
    ![The search field showing the text "Manual Queues", with the Manual Queues option highlighted in the list below](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-manual-queues-applaunch.png)
3. In the **Manual Queues** list, click the manual queue that contains the manual task.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note From release Spring '22, the ​**Queue Items​** LWC component is available with improved UI and much of the same functionality as the older Manual Queue component. To use the newer component, add the ​**Queue Items​** component to your Manual Queue page layout because it's not there by default (see ​[Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5 "Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.")).
4. Do one of the following things:
    
    - If you're in the **Queue Items** section: In the manual task row, to the right of the section, click the drop-down arrow, and then select **Run**.
    
    ![In the Queue Items section, the drop-down arrow is highlighted, and the Run option is selected in the menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-queue_items_dropdwn.png)
    
    - Or, if you're in the **Manual Queue** section: In the **Action** column, in the manual task row, click **Pick up**.
    
    ​![In the Manual Queue section, in the Action column, the Pick Up option is highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_manualqueue_action_eg.png)

The manual task starts and the OmniScript launches. The manual task state changes from **Ready** to **Running**. The "Assigned to User" field is updated to the current user.