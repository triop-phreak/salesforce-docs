---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d6536a3654b15b0172f494accba9b276dbc8435f7150e73fed3bd887a76d154
title: Order Queued Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_queued_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_queued_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d88af5cc01b68ca1838283a012f9f894755e497c8204f5feba49e20f65d4c4c1
description: The order management system sends this notification when the order is queued. The notification message can optionally contain the fields container. The fields container contains any data that must be updated in the order record.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Queued Example for Order Management Integration Layer

The order management system sends this notification when the order is queued. The notification message can optionally contain the **fields** container. The **fields** container contains any data that must be updated in the order record.

```
[
  {
    "orderId": "8111U000000Tq6G",
    "state": "Queued"
  }
]
```

Sample Apex code for invoking the Order Queued notification:

```
Map<String, Object> orderInputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderId": "8111U000000Tq6G","state": "Queued","fields": {"JeopardyStatus__c": "Green"}}');
OdinService.notify(new List<Object> { orderInputMap });
```