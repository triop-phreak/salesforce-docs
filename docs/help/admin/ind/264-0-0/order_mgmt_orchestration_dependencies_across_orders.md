---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8ee59f60e91ea633dc7393b15573c7027014682aca18e2c8a28a808bd23b0b4
title: Orchestration Dependencies Across Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_orchestration_dependencies_across_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_orchestration_dependencies_across_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebae634c11bba995105c5f393f7b5bbac7cf73e57d6e90ff9d178bfa70e5f1ec
description: You can set up orchestration orchestration dependencies across orders using the Related Order scope in an orchestration dependency definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Dependencies Across Orders

You can set up orchestration orchestration dependencies across orders using the Related Order scope in an orchestration dependency definition.

Sometimes it makes sense to split a large order into smaller ones (to avoid governor limits, for example, or to track requests individually). Doing so sometimes means that tasks that depend on each other end up in different orders.

For example, one order contains a **Bill Customer** task that you don't want to run until an **Activate Service** task in a different order is complete.

Industries Order Management can handle those dependencies, allowing you to configure your orchestration so that tasks that depend on others will wait for them, even if they're in different orders.

Let's a simple example. In the following image, the Activate Service task in Suborder 1 must finish before the Bill Customer task in Suborder 2 runs. ![Orchestration items in two orders, showing a dependency from one item to another.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/cross-order/iom_cross-order-chart.png)

Although the tasks are in two separate orders, Order Management handles the dependency smoothly. The customer isn't billed until after the service is activated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note As explained in the Important Considerations section, in this case, you must submit Sub Order 2 before submitting Sub Order 1.

**Important Considerations**

_You must submit orders in the right sequence_: Submit the orders in the sequence that their tasks are run. For example, looking at the earlier image, if you must activate the service before billing the customer, then you must submit the order with the **Activate Service** task before submitting the order with the **Bill Customer** task.

_Two orders can't depend on each other._ In the following image, a task in Suborder 1 depends on a task in Suborder 2 and vice versa. This configuration simply won't work.

![Orchestration items of two suborders, showing items from each order depending on an item from the other.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/cross-order/iom_cross-order-chart-brk.png)