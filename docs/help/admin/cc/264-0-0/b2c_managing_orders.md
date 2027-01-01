---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d33c96afa6cd027a09cf5f6ff320b489798717e95524622dcce38e6d468ed6
title: Manage Orders in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: def3b11ce7a78db071ba2c4dc2c96c08ff1356a74c4557d83e533eeb1fa57f34
description: While you use a separate system to process orders, you can also use Business Manager for initial order creation and to manage order-related processes in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Orders in B2C Commerce

While you use a separate system to process orders, you can also use Business Manager for initial order creation and to manage order-related processes in B2C Commerce.

- **[Find Orders](https://help.salesforce.com/s/articleView?id=cc.b2c_finding_an_order.htm&release=264.0.0&type=5)**  
    After an order is created in the storefront, view order details in Business Manager. Search using simple or advanced search parameters, or search by multiple order numbers. B2C Commerce performs full text case-insensitive search.
- **[Update Orders](https://help.salesforce.com/s/articleView?id=cc.b2c_update_orders.htm&release=264.0.0&type=5)**  
    You can update a B2C Commerce order after it's submitted. For example, you can correct customer information or change the status. If you use Salesforce Order Management (SOM), then after an order is sent to Order Management, manage it there.
- **[Cancel Orders](https://help.salesforce.com/s/articleView?id=cc.b2c_cancel_orders.htm&release=264.0.0&type=5)**  
    You can cancel an order that is in New, Open, or Completed Status. You can't cancel a failed order. To cancel an order associated with active post-processing objects, such as shipping orders, returns, or appeasements, you must cancel them. If you use B2C Commerce Order Management, then after an order is sent to Order Management, manage it there.
- **[Resubmit Orders to Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_resubmit_om_orders.htm&release=264.0.0&type=5)**  
    If B2C Commerce failed to submit an order to Order Management, or a submitted order is missing information, you can manually resubmit it. You can only resubmit orders that are in Sending or Accepted status and have not yet been allocated.
- **[Delay Order Exports for B2C Stores](https://help.salesforce.com/s/articleView?id=cc.b2c_delaying_orders.htm&release=264.0.0&type=5)**  
    To await the results of asynchronous actions on an order, you can delay order exports.
- **[Track Changes: Shipping Orders, Invoices, or Returns](https://help.salesforce.com/s/articleView?id=cc.b2c_tracking_changes_shipping_orders_invoices_returns.htm&release=264.0.0&type=5)**  
    After you integrate automated order routing and payment processing capabilities into B2C Commerce, track changes by these jobs on shipping orders, invoices, or returns by individual order in the Business Manager Ordering module. On the Order details page, the Shipping Orders, Invoices, and Returns tabs appear only when an order contains a shipping order, invoice, or return, respectively. The information on these tabs is read-only.
- **[Delete Orders](https://help.salesforce.com/s/articleView?id=cc.b2c_delete_orders.htm&release=264.0.0&type=5)**  
    You can delete a B2C Commerce order that has an order status of Created, Canceled, Replaced, or Failed, or that has an export status of Exported, and that has no associated replacement order. Deleting an order doesn't delete the data stored in Salesforce Order Management or in any external order management system.