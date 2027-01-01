---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0838b31d56edaa36ee36563c3af07ca9311b4d6121c9fc18f1a115f4843633e
title: Return an Order Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_items_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_items_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c65e87986369a6d227505c8f1b6dae5189f970e57445ba339c86a1a6e761f35
description: Digital selling channels give customers many ways to initiate and complete returns for items that they purchased online. Order Management tools help you manage the various return scenarios.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return an Order Item

Digital selling channels give customers many ways to initiate and complete returns for items that they purchased online. Order Management tools help you manage the various return scenarios.

- **[Choose a Return Type](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_types.htm&release=264.0.0&type=5)**  
    When processing a return, you can process a simple return and issue a refund or create a return order and return merchandise authorization.
- **[Create a Simple Return with a Refund](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_items.htm&release=264.0.0&type=5)**  
    Use the simple return workflow to process a return for one or more items and issue a refund. For example, a customer can use a return slip included with the order invoice to return items directly to you without contacting a service rep or creating a return request online. If you don’t track returns that are initiated online or through a service rep, you can also use this workflow. You can process a simple return with a refund only for items that are fulfilled and associated with an order summary.
- **[Using Return Merchandise Authorization](https://help.salesforce.com/s/articleView?id=commerce.om_process_return_merchandise_authorization.htm&release=264.0.0&type=5)**  
    Sometimes, it’s useful to track the return process before issuing a refund. A return merchandise authorization (RMA) gives you closer oversight on the return process, to make sure that the product is returned in the appropriate condition and quantity. RMAs can be especially user for larger, more expensive items, or for smaller businesses that have limited stock. For example, if the wrong product was shipped, the RMA ensures the product is returned before you refund the cost.
- **[Charge Return and Cancel Fees](https://help.salesforce.com/s/articleView?id=commerce.om_charge_return_fees.htm&release=264.0.0&type=5)**  
    You can charge fees for an order item being returned or canceled. Create one or more products to represent the fees, then implement a return or cancel process that handles them.
- **[View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5)**  
    A return order record contains details about the returned items and related records, including the associated order summary.