---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9d8c7c39cca32305b08d9b2be383e0882442ef7bfd55b754f18c42ab6fee9ce
title: Order Accepted Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_accepted_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 739dcd771994a1932f81134cd2ee32be81e1e4e2f4b00560ff2a85dfacb2fac8
description: This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that the supplemental order can be successfully processed The previous order was successfully frozen and the supplemental order is now being fulfilled. In such cases, the order management system sends an Order Accepted notification message.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Accepted Example for Order Management Integration Layer

This notification is sent when a supplemental order is created and submitted, and the order management system processes the fulfillment of the supplemental order. During fulfillment, the order management system might determine that the supplemental order can be successfully processed The previous order was successfully frozen and the supplemental order is now being fulfilled. In such cases, the order management system sends an **Order Accepted** notification message.

The optional **fields** container stores any data that must be updated to the Order record.

```
[
  {
    "orderId": "8011U000000Tq0H",
    "state": "Accepted"
  }
]
```

The following Apex code example shows how to invoke the Order Accepted notification:

```
Map<String, Object> orderInputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderId": "8013i000000qvWhAAI","state": "Accepted","fields": {"JeopardyStatus__c": "Green"}}');
OdinService.notify(new List<Object> { orderInputMap });
```