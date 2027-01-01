---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9828679293b19b9f783458ce7d6460a74d4cf6ed92efca2595ad8b8e4399b728
title: Order Management Integration in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_management_integration_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_management_integration_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d92f8681fcdd7248b2c0d56a59851dfce8315d689b7bda18b0a5d8d36fc61d
description: You can configure how Industries CPQ interacts with external order management systems.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Management Integration in Industries CPQ

You can configure how Industries CPQ interacts with external order management systems.

Sample payloads and known responses such as notification payloads, reason codes, state values, and so on, are included. Also described is how you can extend or inject and define your own implementation for integrations in the event the default payload formats are not sufficient or you must build different transport methods for integration.

The Order Management Integration Layer exposes an interface that can accept notifications from order management systems.

- **[Invoke the Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_invoking_the_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    You can invoke the Order Management Integration Layer in either of two ways: through APEX code or through a REST API call.
- **[Omnistudio Data Mapper Setup for Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_dataraptor_setup_for_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    Order Management Integration Layer requires the OrderBackSync and OrderItemBackSync Data Mappers to update order records.
- **[Order Management Integration Layer Messages Initiated by CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_order_management_integration_layer_messages_initiated_by_cpq.htm&release=264.0.0&type=5)**  
    Order Management Integration Layer responds to certain messages sent by Industries CPQ to the order management system.
- **[Create Hooks for Odin Notification Handlers](https://help.salesforce.com/s/articleView?id=ind.comms_create_hooks_for_odin_notification_handlers.htm&release=264.0.0&type=5)**  
    Odin Notification Handler APIs provide an option to let you write custom pre and post-hooks for each API to implement custom logic.