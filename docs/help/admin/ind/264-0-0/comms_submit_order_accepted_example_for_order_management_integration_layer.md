---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e4e068afb10e0814f349e96ac7f522c1ad6d2aee66b2271d19cc8df98a1f46
title: Submit Order Accepted Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_submit_order_accepted_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef38afc8b69e9e3eb7c7e9f9aa021630868d905e426b4cccd68d98bf3910a952
description: A Submit Order Accepted response occurs when a submitted order can be fulfilled by an order management system. The response may or may not contain a fields section, as shown in the following examples.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Submit Order Accepted Example for Order Management Integration Layer

A  Submit Order Accepted response occurs when a submitted order can be fulfilled by an order management system. The response may or may not contain a `fields` section, as shown in the following examples.

With fields:

```
[
    {
        "orderId": "8011U000000Tq5l",
        "state": "Accepted",
		"fields" :
		{
		    "DueDate__c": "2020-08-28T02:42:19.861Z",
		    "ThorJeopardyStatus__c": "Green"
		}
    }
]
```

Without fields:

```
[
    {
        "orderId": "8011U000000Tq5l",
        "state": "Accepted",
    }
]
```