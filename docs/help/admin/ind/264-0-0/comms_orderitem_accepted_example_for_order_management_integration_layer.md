---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34d3ea500e62d64a99f1f22163bc3976584af8f0d09cd1999b0a162e19cba6f
title: OrderItem Accepted Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_orderitem_accepted_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4530d4c012f35e5649615c07473fd40600f6dd4a45313762096437b27b70fcf
description: This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a particular order item can successfully supersede an order item from a previous order. In such cases, the order management system sends the OrderItem Accepted notification.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OrderItem Accepted Example for Order Management Integration Layer

This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that a particular order item can successfully supersede an order item from a previous order. In such cases, the order management system sends the **OrderItem Accepted** notification.

You can optionally include the OrderItem Accepted notification in the Order Accepted payload.

The notification message may optionally contain **fields** and **describedBy** containers. The **fields** container contains any data that must be updated in the OrderItem record.

The **describedBy** container stores any data that must be updated in the OrderItem.

```
[
  {
    "orderItemId": "8011U000000Tq0H",
    "state": "Accepted"
  }
]
```

Sample Apex code for invoking the OrderItem Accepted notification:

```
Map<String, Object> orderItem1InputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderItemId": "8023i000000qpqn","state": "Accepted","fields": {"DueDate__c": "2019-10-01T10:00:23+10:00","JeopardyStatus__c": "Green"},"describedBy": {"IMSI": "00000000","MSISDN": "61456273222"}}');  
OdinService.notify(new List<Object> { orderItem1InputMap });
```