---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be8f79f0d23b3698af17bf075723f4e81ea3479e93b2cd91b5b64afa7c05e3f
title: Order Management Integration Layer Messages Initiated by CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_management_integration_layer_messages_initiated_by_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_management_integration_layer_messages_initiated_by_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a650339e8c9271ea823f4acfcc517841fd1f3112602bf0273c6ef83a2c58919e
description: Order Management Integration Layer responds to certain messages sent by Industries CPQ to the order management system.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Management Integration Layer Messages Initiated by CPQ

Order Management Integration Layer responds to certain messages sent by Industries CPQ to the order management system.

- [Submit Order Request](https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_request_for_order_management_integration_layer.htm&release=264.0.0&type=5 "If the order management system requires more details than those available in the order, Order Management Integration Layer provides a way to query for details such as the order header record and order product records.")
- [Freeze Order Request](https://help.salesforce.com/s/articleView?id=ind.comms_freeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5 "If a user chooses to freeze a submitted order or stop it from proceeding, Order Management Integration Layer sends a Freeze Order request.")
- [Unfreeze Order Request](https://help.salesforce.com/s/articleView?id=ind.comms_unfreeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5 "When order fulfillment is frozen (or paused) the user can unfreeze the order by issuing a request to unfreeze (or resume) the order.")

These are synchronous requests and responses.

- **[Submit Order Request for Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_request_for_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    If the order management system requires more details than those available in the order, Order Management Integration Layer provides a way to query for details such as the order header record and order product records.
- **[Freeze Order Request and Response for Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_freeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    If a user chooses to freeze a submitted order or stop it from proceeding, Order Management Integration Layer sends a Freeze Order request.
- **[Unfreeze Order Request and Response for Order Management Integration Layer](https://help.salesforce.com/s/articleView?id=ind.comms_unfreeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5)**  
    When order fulfillment is frozen (or paused) the user can unfreeze the order by issuing a request to unfreeze (or resume) the order.