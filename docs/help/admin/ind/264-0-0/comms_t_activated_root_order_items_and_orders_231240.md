---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e66979d75c6989df500d3d72bb27428a78a0c32e8199db5741393779b00718
title: Activated Root Order Items and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_activated_root_order_items_and_orders_231240.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_activated_root_order_items_and_orders_231240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a88166b17835167aa121cf766d53e6127f41959fbf84e98be15914d6e050f304
description: The Activated state indicates that an order item (or entire order) is complete and cannot be changed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activated Root Order Items and Orders

The _Activated_ state indicates that an order item (or entire order) is complete and cannot be changed.

- _A root order item_ automatically moves to the Activated state when all of its downstream order items and orchestration tasks are complete. At this point, no changes can be made to the root order item or any of its downstream order items. Other root order items in the order aren't affected, so they might still be in a state that allows a change.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If a root order item has no tasks associated with it, then it will not be activated until the entire order is activated.
- _An order_ automatically moves to the _Activated_ state when all of its associated order items are complete. At this point, no changes can be made to any part of the order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Because Order Management automatically moves items to the activated state, you should never change the state yourself. Doing so, whether manually or programmatically, will lead to errors.

Key concepts for activated orders and root order items:

- Orders and root order items move to the activated state automatically, with no need for a specialized task.
- Once an order or root order item is activated, the following three fields are updated:
    
    - Order.Status = Activated
    - Order.OrderStatus\_\_c = Activated
    - Order.FulfilmentStatus\_\_c = Activated
- All associated items must be in one of the following states before the root order item or order moves into the activated state:
    
    - Complete
    - Skipped
    - Canceled
    - Discarded
    - Failed Discarded