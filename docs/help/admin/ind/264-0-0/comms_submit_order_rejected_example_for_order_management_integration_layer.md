---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c7865dc12ccaf411d3e11c6081554bc7c3a96d5a3f75b92bcaac57e6b73296a
title: Submit Order Rejected Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_submit_order_rejected_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_rejected_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e1c7d7e0b028ae14eac54efe65fef86ca2d9caff2547f28997eb9b7880eb083
description: An Order Rejected response is returned when a submitted order cannot be fulfilled by an order management system. The response may or may not contain a fields section, as shown in the following examples.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Submit Order Rejected Example for Order Management Integration Layer

An Order Rejected response is returned when a submitted order cannot be fulfilled by an order management system. The response may or may not contain a `fields` section, as shown in the following examples.

With fields:

```
[
    // Supplemental Order Item rejected
    {
        "orderItemId": "8021U000000hv6T",
        "state": "Rejected",
        "reasonCode": "PONR",
        "reasonDescription": "Point of Non Return is reached"
		"fields" :
		{
		    "CustomName__c": "IphoneX125",
		    "Memory__c": "125GB"
		}
    },
    // Supplemental Order rejected
    {
        "orderId": "8011U000000Tq5l",
        "state": "Rejected",
        "reasonCode": "PONR",
        "reasonDescription": "Point of Non Return is reached"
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
    // Supplemental Order Item rejected
    {
        "orderItemId": "8021U000000hv6T",
        "state": "Rejected",
        "reasonCode": "PONR",
        "reasonDescription": "Point of Non Return is reached"
    },
    // Supplemental Order rejected
    {
        "orderId": "8011U000000Tq5l",
        "state": "Rejected",
        "reasonCode": "PONR",
        "reasonDescription": "Point of Non Return is reached"
    }
]
```