---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7fe1dd6369e28d6d4f4c0691c941278ef08999dab252666c1ec42c3e4c91675
title: Synchronize Data across Order Items from Different Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_synchronize_data_across_order_items_from_different_orders_232670.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_synchronize_data_across_order_items_from_different_orders_232670.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c51e62460358938df9bfb4171e393247b87c884a0101c6c5cd9b03ffa5aa90c
description: To synchronize data across Order Items from different orders, use an Auto Task to trigger a request to the Order Management Plus AutoTask service.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Synchronize Data across Order Items from Different Orders

To synchronize data across Order Items from different orders, use an Auto Task to trigger a request to the Order Management Plus AutoTask service.

1. Configure an item implementation with `http://product-autotasks/synchronizeOrderItems` for the Thor Implementation.
    
    ![Order Item Detail: OMPlus Synchronize Order Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_sync_itemimpl.png)
2. Configure an auto task with the above item implementation.
    
    ![Orchestration Item Definition example. The Record Type is Auto Task and the Item Implementation is set to: OMPlus Synchronize Order Items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_sync_autotask.png)

The auto task does the following things:

- Acquires a lock against all the root assets associated with the order.
- Detects any other processes associated with these assets.
- Determines the latest update of attributes and actions that are in progress for those assets.
- Copies the latest update values to the order item for this order and to the associated downstream orders.