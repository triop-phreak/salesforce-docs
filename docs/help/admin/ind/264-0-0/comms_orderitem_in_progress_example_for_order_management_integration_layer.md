---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f129ba4afed90eb4fc8870c7e5b547188db9178de2cc5d9a99982aa8b2b8816e
title: OrderItem In Progress Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_orderitem_in_progress_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_in_progress_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0106aa604b11cb2da8f651410871e15d0098bc6f20597d9a9e8cf4a64caf50
description: This notification is sent when an order is created and submitted to the order management system. During the processing of the order, the order management system might send the OrderItem In Progress notification message. It can send fields or describedBy container in the notification message. The fields container can contain any data that must be updated in the order item record. The describedBy container may contain data that must be updated to attributes of the order item.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OrderItem In Progress Example for Order Management Integration Layer

This notification is sent when an order is created and submitted to the order management system. During the processing of the order, the order management system might send the OrderItem In Progress notification message. It can send **fields** or **describedBy** container in the notification message. The **fields** container can contain any data that must be updated in the order item record. The **describedBy** container may contain data that must be updated to attributes of the order item.

```
[
  {
    "orderItemId": "8021U000000hv6T",
    "state": "In Progress",
    "PONR": true,
    "fields": {
        "meta": {
            "updateMethod": "dataraptor"
      },
      "vlocity_cmt__DueDate__c": "2019-10-01T10:00:23+10:00",
      "vlocity_cmt__JeopardyStatus__c": "Green"
    },
    "describedBy": {
      "IMSI": "00000000",
      "MSISDN": "61456273222"
    }
  }
]
```

Sample Apex code for invoking the OrderItem In Progress notification:

```
Map<String, Object> orderItem1InputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderItemId": "8023i000000qpqn","state": "In Progress","fields": {"DueDate__c": "2019-10-01T10:00:23+10:00","JeopardyStatus__c": "Green"},"describedBy": {"IMSI": "00000000","MSISDN": "61456273222"}}');  
OdinService.notify(new List<Object> { orderItem1InputMap });
```