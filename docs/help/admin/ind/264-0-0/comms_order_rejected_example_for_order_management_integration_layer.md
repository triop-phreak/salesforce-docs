---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255564f519e76ded9db46ec99f19ff75ee9c5821bf8aeec64b8a182f35164ca4
title: Order Rejected Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_rejected_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_rejected_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afc57ded00a0c04b65536165ce4c66fafc23cdefab41c43c723496eaba5898a3
description: This notification is sent when a supplemental order is created and submitted. The order management system processes the fulfillment of the supplemental order.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Rejected Example for Order Management Integration Layer

This notification is sent when a supplemental order is created and submitted. The order management system processes the fulfillment of the supplemental order.

During fulfillment, the order management system might determine that it cannot proceed with the supplemental order. In such cases, it sends a notification message to CPQ that the supplemental order is Rejected.

Similar to the Order Activated notification message, an optional **fields** container is included allowing the order management system to pass any values for any of the **Order** fields.

```
[
  {
    "orderId": "8011U000000Tq5l",
    "state": "Rejected",
    "reasonCode": "PONR",
    "reasonDescription": "Point of Non Return is reached"
  }
]
```

The following Apex code example shows how to invoke the Order Rejected notification:

```
Map<String, Object> orderInputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderId": "8013i000000qvWhAAI","state": "Rejected","fields": {"JeopardyStatus__c": "Green"}}');
OdinService.notify(new List<Object> { orderInputMap });
```