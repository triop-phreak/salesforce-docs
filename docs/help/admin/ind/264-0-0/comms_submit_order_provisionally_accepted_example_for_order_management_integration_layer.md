---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c81d16820f3d8be33a86370803e08acb0329d0dcc125b89c0daf7672e900a2e5
title: Submit Order Provisionally Accepted Example for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_submit_order_provisionally_accepted_example_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_provisionally_accepted_example_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbe97946271a38fba4f0362d4b8fd51d3f4dd3bba5fae0d0f3d90b76e3d430d
description: A Submit Order Provisionally Accepted response typically occurs when a supplemental order is submitted to an order management system and that system needs time to determine if the changes requested in a supplemental order can be fulfilled. The response may or may not contain a fields section, as shown in the following examples.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Submit Order Provisionally Accepted Example for Order Management Integration Layer

A Submit Order Provisionally Accepted response typically occurs when a supplemental order is submitted to an order management system and that system needs time to determine if the changes requested in a supplemental order can be fulfilled. The response may or may not contain a `fields` section, as shown in the following examples.

With fields:

```
[
    // Supplemental Order Item accepted
    {
        "orderItemId": "8021U000000hv6T",
        "state": "Provisionally Accepted",
		"fields" :
		{
		    "CustomName__c": "IphoneX125",
		    "Memory__c": "125GB"
		}
    },
    // Supplemental Order accepted
    {
        "orderId": "8011U000000Tq5l",
        "state": "Provisionally Accepted",
		"fields" :
		{
		    "DueDate__c": "2020-08-28T02:42:19.861Z",
		    "ThorJeopardyStatus__c":"Green"
		}
    }
]
```

Without fields:

```
[
    // Supplemental Order Item accepted
    {
        "orderItemId": "8021U000000hv6T",
        "state": "Provisionally Accepted",
    },
    // Supplemental Order accepted
    {
        "orderId": "8011U000000Tq5l",
        "state": "Provisionally Accepted",
    }
]
```