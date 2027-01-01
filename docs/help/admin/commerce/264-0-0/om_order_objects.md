---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 961e60209774fbfeff2badf5f6dd478343599ce0288ccc2ea405ef1c7c17f7cb
title: Order Management Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4203ff9190824f01c3cba251a43651fc1d15424c4ee47b97a93b0425bb829d12
description: Order Management objects, together with existing objects, represent the elements of an order as the order progresses through the order lifecycle. The process for creating records in Order Management depends on your storefront. For example, if you use Salesforce B2C Commerce, the B2C Commerce Integration imports order data into Order Management. The terms “item” and “product” are used interchangeably throughout Order Management. Usually, technical areas like APIs and flow actions use “item,” while the user interface uses “product.”
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Objects

Order Management objects, together with existing objects, represent the elements of an order as the order progresses through the order lifecycle. The process for creating records in Order Management depends on your storefront. For example, if you use Salesforce B2C Commerce, the B2C Commerce Integration imports order data into Order Management. The terms “item” and “product” are used interchangeably throughout Order Management. Usually, technical areas like APIs and flow actions use “item,” while the user interface uses “product.”

- **[Summary Objects and Change Objects](https://help.salesforce.com/s/articleView?id=commerce.om_summary_change_objects.htm&release=264.0.0&type=5)**  
    A summary object provides a dynamic view of current order data.
- **[Adjustment Objects](https://help.salesforce.com/s/articleView?id=commerce.om_adjustment_objects.htm&release=264.0.0&type=5)**  
    An adjustment object represents discounts applied to an order or order product. Adjustment summary objects provide a dynamic view of adjustments.
- **[Platform Events for Order Management Objects](https://help.salesforce.com/s/articleView?id=commerce.om_platform_events.htm&release=264.0.0&type=5)**  
    Order Management includes platform events that provide order-related notifications.
- **[Objects Used by Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_objects_used_by_order_management.htm&release=264.0.0&type=5)**  
    Order Management objects, together with existing objects, represent the elements of an order as it progresses through its lifecycle.
- **[Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5)**  
    Learn about the standard objects and fields available for reporting in Order Management.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")