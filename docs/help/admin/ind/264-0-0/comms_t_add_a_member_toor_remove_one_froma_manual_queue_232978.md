---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70a8b49c69fee16eaa66affa45523e9c1d667f95968a44869f3537e3f2940502
title: Add a Member to, or Remove one from, a Manual Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_a_member_toor_remove_one_froma_manual_queue_232978.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_member_toor_remove_one_froma_manual_queue_232978.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e929ab30d283731341facea8ae1ab4228a6727508090de0dbd8d8bf23a495662
description: To manage the members associated with a manual queue, press the Add Member or Remove Member button on the Manual Queues page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Member to, or Remove one from, a Manual Queue

To manage the members associated with a manual queue, press the **Add Member** or **Remove Member** button on the Manual Queues page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

From release Spring '22, the **Queue Items** LWC component is available with improved UI and much of the same functionality as the older Manual Queue component. To use the newer component, add the **Queue Items** component to your Manual Queue page layout because it's not there by default (see [Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5 "Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.")).

To add a member to, or remove one from, a manual queue, follow these steps:

1. Go to the manual queue that you want to work with (from the app launcher, search for Manual Queues).
2. From the User Membership section, click either **Add Member** or **Remove Member**. A list appears below the button.
    
    - The **Add Member** list shows those members of the org who have not been deactivated and aren't already in the queue.
    - The **Remove Member** list shows members of the queue.
    
    ![The User Membership section of Manual Queues, with the Remove Member list showing and highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_remove_man_q.png)
3. Check the box next to the members that you want to add or remove (depending on which button you clicked in the step above).
4. Click **Save**.

The user has been added or removed from the Manual Queue.