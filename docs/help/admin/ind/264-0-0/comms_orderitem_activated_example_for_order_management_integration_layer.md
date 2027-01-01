---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8635578dbcc8c719968eae5cca9343b2e2376e4c2b33969b44a92bb33d3da219
title: OrderItem Activated Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_orderitem_activated_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_orderitem_activated_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 342f03ab8fc9078a65cffdc3baf07f71050e39892fd71787f1e96f13ea55ab89
description: Order Management Integration Layer sends the OrderItem Activated notification when the order management system fulfills order items that are part of either an original order or a supplemental order. The order management system sends this notification to CPQ when the order item is activated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OrderItem Activated Example for Order Management Integration Layer

Order Management Integration Layer sends the OrderItem Activated notification when the order management system fulfills order items that are part of either an original order or a supplemental order. The order management system sends this notification to CPQ when the order item is activated.

The optional **fields** parameter in the notification message can contain any data that must be set in the order item fields.

The optional **describedBy** container can contain any data that must be set to attributes of an order item. Any attribute that is set is copied to the asset.

```
[
  {
    "orderItemId": "8021U000000hv6T",
    "state": "Activated",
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

Sample Apex code example for invoking the OrderItem Activated notification:

```
Map<String, Object> orderItem1InputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderItemId": "8023i000000qpqn","state": "Activated","fields": {"DueDate__c": "2019-10-01T10:00:23+10:00","JeopardyStatus__c": "Green"},"describedBy": {"IMSI": "00000000","MSISDN": "61456273222"}}');  
OdinService.notify(new List<Object> { orderItem1InputMap });
```

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

When the OrderItem Activated notification is received, Order Management Integration Layer updates the fields and attributes for the order item for which the notification is sent. It also marks the order item and its children (if any) as Activated. This notification does not create an asset.