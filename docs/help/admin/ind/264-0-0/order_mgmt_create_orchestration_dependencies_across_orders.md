---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1395c9439449e1ffd8dacd7d425390370e106d114cad2cd5e2cd50ec2866aa37
title: Create Orchestration Dependencies Across Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_orchestration_dependencies_across_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_orchestration_dependencies_across_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c30ec0a48f22058f517c63ceef0cfee6e3e7935a878b86cb700efa507b2988
description: You can configure orchestration tasks to depend on tasks in related orders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Orchestration Dependencies Across Orders

You can configure orchestration tasks to depend on tasks in related orders.

Before following the steps on this page, check whether you need to add the **Related Order** item to the appropriate place. See [Add the Related Order option to Orchestration Dependency Definition Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_add_related_order_orch_dependency_definition_scope.htm&release=264.0.0&type=5 "To take advantage of related orders, you must add the Related Order scope option to fields and relationships.")

Configure two or more orders to be related (that is, so that one is the parent of others). You can then configure tasks to have a dependencies on tasks in related orders.

1. Add and allow the CrossOrderDependencyAllowed custom setting. See [Add a Custom Setting to Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_custom_setting_to_order_management_242191.htm&release=264.0.0&type=5 "Sometimes the XOM Custom Setting that you expect to see isn't in the list of Order Management custom settings. In that case, you can add a new custom setting.")
2. Set the dependency between two orchestration items as usual, with one difference: Set the scope to **Related Order**.
    
    ![The Scope list with Related Order highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/cross-order/iom_related-order.png)
3. Set an order as a parent of any other orders that should be related: Edit the **Parent Order** field in the Order Detail section of the order.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note It doesn't matter which order is the parent. As long as one order is the parent of others, then they're all related and dependencies work correctly across all them.
    
    ![The Order Detail section of an order, with Parent Order highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/cross-order/iom_order-parent.png)