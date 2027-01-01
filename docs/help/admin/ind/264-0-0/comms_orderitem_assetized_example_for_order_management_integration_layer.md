---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9669c1b3404a95c516c5f08aba5a7f0d517163803e53e01ff5c85f26e031b00
title: OrderItem Assetized Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_orderitem_assetized_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_assetized_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c27a6d3427ac42a8c79457570179f229e647a89be857540675a5b3a10d55261d
description: When the order management system is instructed to create an asset before the order item is fulfilled, the OrderItem Asset notification is called. The notification can send fields or describedBy container in the notification message. The fields container may contain any data that must be updated in the OrderItem record. The describedBy container may contain data that muat be updated to attributes of the order item.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OrderItem Assetized Example for Order Management Integration Layer

When the order management system is instructed to create an asset before the order item is fulfilled, the OrderItem Asset notification is called. The notification can send **fields** or **describedBy** container in the notification message. The **fields** container may contain any data that must be updated in the **OrderItem** record. The **describedBy** container may contain data that muat be updated to attributes of the order item.

```
[
  {
    "orderItemId": "8021U000000hv6T",
    "state": "Assetize",
    "fields": {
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

Sample Apex code for invoking the Order Assetized notification:

```
Map<String, Object> orderItem1InputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderItemId": "8023i000000qpqn","state": "Assetize","fields": {"DueDate__c": "2019-10-01T10:00:23+10:00","JeopardyStatus__c": "Green"},"describedBy": {"IMSI": "00000000","MSISDN": "61456273222"}}'); OdinService.notify(new List<Object> {orderItem1InputMap});
```