---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee10a00470c8a8e04de69acf37fd249e5d64abdcf8b3adb4dd091f2ef241d17
title: Omnistudio Data Mapper Setup for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_dataraptor_setup_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_dataraptor_setup_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0636d83fc35beb34117bfc108410bebf7b061011903768412945b0fa3eece047
description: Order Management Integration Layer requires the OrderBackSync and OrderItemBackSync Data Mappers to update order records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Omnistudio Data Mapper Setup for Order Management Integration Layer

Order Management Integration Layer requires the OrderBackSync and OrderItemBackSync Data Mappers to update order records.

These Data Mappers have these features:

- Map fields from incoming messages to order record or order item record fields.
- Support custom field names and dot notation.
    
    Dot-notation example: `Account.PrimaryContactId__r.IsPartner__c` will allow you to update a contact's field from an order.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Data Mapper can negatively impact performance because of additional DML and SOQL transactions. If you know the field names that need to be updated and those fields are not a lookup to a related record, then you can send the field names and their values in the fields and specify the updateMethod to be directfieldupdate. This slightly improves performance by avoiding Data Mapper-related DML and SOQL transactions.

## Order-Level Notification

Order-level notification messages contain sections that update order record fields. To perform updates, Order Management Integration Layer requires a Data Mapper named OrderBackSync, which will map the fields in the incoming notification messages to the corresponding order record fields.

OrderBackSync is invoked by the following types of order-level notifications:

- [Order Accepted](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a particular order item can successfully supersede an order item from a previous order. In such cases, the order management system sends the OrderItem Accepted notification.")
- [Order Activated](https://help.salesforce.com/s/articleView?id=ind.comms_order_activated_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "The Order Management Integration Layer sends this notification when the order management system fulfills orders that are either original or supplemental orders. The notification is sent to CPQ when the order is activated. The optional fields parameter can include any data that must be set in order fields.")
- [Order In Progress](https://help.salesforce.com/s/articleView?id=ind.comms_order_in_progress.htm&release=264.0.0&type=5 "This notification is sent when an order is created and submitted to the order management system. The order management system might send the Order In Progress notification message when processing the order. It can also send the fields container in the notification message, which contains any data that must be updated in the order record.")
- [Order Queued](https://help.salesforce.com/s/articleView?id=ind.comms_order_queued_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "The order management system sends this notification when the order is queued. The notification message can optionally contain the fields container. The fields container contains any data that must be updated in the order record.")
- [Order Rejected](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_rejected.htm&release=264.0.0&type=5 "This notification is sent when a supplemental order is created and submitted and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a certain order item in the supplemental order cannot be processed. In such cases, it sends a notification message to CPQ that the order item in the supplemental order is rejected.")

## Order Item-Level Notification

OrderItem-level notification messages contain sections that update fields and attributes. For field updates, Order Management Integration Layer requires a Data Mapper named OrderItemBackSync, which will map the fields in the incoming notification message to the corresponding order item record fields.

OrderItemBackSync is invoked by the following types of order item-level notifications:

- [OrderItem Accepted](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a particular order item can successfully supersede an order item from a previous order. In such cases, the order management system sends the OrderItem Accepted notification.")
- [OrderItem Activated](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_activated_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "Order Management Integration Layer sends the OrderItem Activated notification when the order management system fulfills order items that are part of either an original order or a supplemental order. The order management system sends this notification to CPQ when the order item is activated.")
- [OrderItem Assetized](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_assetized_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "When the order management system is instructed to create an asset before the order item is fulfilled, the OrderItem Asset notification is called. The notification can send fields or describedBy container in the notification message. The fields container may contain any data that must be updated in the OrderItem record. The describedBy container may contain data that muat be updated to attributes of the order item.")
- [OrderItem In Progress](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_in_progress_example_for_order_management_integration_layer.htm&release=264.0.0&type=5 "This notification is sent when an order is created and submitted to the order management system. During the processing of the order, the order management system might send the OrderItem In Progress notification message. It can send fields or describedBy container in the notification message. The fields container can contain any data that must be updated in the order item record. The describedBy container may contain data that must be updated to attributes of the order item.")
- [OrderItem Rejected](https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_rejected.htm&release=264.0.0&type=5 "This notification is sent when a supplemental order is created and submitted and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a certain order item in the supplemental order cannot be processed. In such cases, it sends a notification message to CPQ that the order item in the supplemental order is rejected.")

- **[Notification Examples for Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_notification_examples_for_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    Order Management Integration Layer can send field updates for the following notifications. When the fields container is included in a notification, the corresponding Omnistudio Data Mapper is invoked: OrderBackSync or OrderItemBackSync.