---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7abf58eed82d99318192bfebb786b7f9691ea7441140e82a877a8de67cb2203e
title: Order Management Lifecycle Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_lifecycle_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b65f9866c60426ceec9f5886634109733d46fd78f4a480f48eb7821fc68f869
description: Each order in Order Management moves through a series of stages that collectively make up the order lifecycle.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Lifecycle Stages

Each order in Order Management moves through a series of stages that collectively make up the order lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Order Management moves an order through these stages.

- Capture—The customer places an order on your storefront. Order details are submitted to Order Management. Payment for order items is authorized.
- Fulfillment—The order is assigned to a fulfillment location where order items are readied for shipping.
- Delivery—The order is transferred to a shipping carrier for delivery. Payment for the items is captured.
- Service—Service agents respond to service requests and process cancellations, returns, exchanges, reshipments, refunds, and discounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note The order management lifecycle activities for a B2B order can vary, but the main stages of capture, fulfillment, delivery, and service are applicable for both B2C and B2B customers.

Here’s a snapshot of what the order management lifecycle looks like for a typical B2C retail order.

![The order lifecycle from point of purchase to order delivery.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_order_lifecycle_mgmt.png)

As an order moves through these stages in the Order Management app, all activity associated with the order is reflected in the order summary record. You manage an order throughout the order lifecycle by using the order summary record and the tools provided in the Order Management Console.

#### See Also

- [Order Management Lifecycle Types](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_types.htm&release=264.0.0&type=5 "An order summary’s lifecycle type specifies whether you manage it with Order Management features.")
- [Order Management Lifecycle Statuses](https://help.salesforce.com/s/articleView?id=commerce.om_lifecycle_object_status.htm&release=264.0.0&type=5 "Each object type has status categories with default statuses that reflect the order lifecycle. Find these statuses in Object Manger, in the Statuses section of an object type. You can’t change the status categories, but you can customize and add statuses as long as you associate each status with a status category. Having status categories that never change is helpful if you have custom processes that depend on a record’s status category.")
- [Choose the Lifecycle Type for an Order](https://help.salesforce.com/s/articleView?id=commerce.om_choosing_the_lifecycle_type_for_an_order.htm&release=264.0.0&type=5 "You set the lifecycle type for an order when you create an order summary.")