---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1775c000345d3930fc5bc43f9134d8cfb30d26ac9a8f3422f4fc2047deb77c48
title: Integration Adapters That Are Included with Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_integration_adapters_that_are_included_with_order_management_235404.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_integration_adapters_that_are_included_with_order_management_235404.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ecbf7878488b96b50b4cb0a2a5d3ce288bff6843dbccdc4e22c9e7db4340617
description: Industries Order Management offers two integration adapters (plus a legacy adapter) to help integrate with external systems without a lot of customization. Although these adapters can be extended and customized, they can also be used as-is.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Integration Adapters That Are Included with Order Management

Industries Order Management offers two integration adapters (plus a legacy adapter) to help integrate with external systems without a lot of customization. Although these adapters can be extended and customized, they can also be used as-is.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

You call an integration adapter from a special orchestration item called a callout. When you define the callout, you specify the integration adapter. See [Creating a Callout Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_callout_orchestration_item_definition_235909.htm&release=264.0.0&type=5 "Order Management communicates with external systems using a special orchestration item called a callout (or callout task).")

- **XOMEnhancedSystemInterface**: For synchronous communication. That is, when you expect the external system to respond almost immediately. See: [XOMEnhancedSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_xomenhancedsysteminterface_235605.htm&release=264.0.0&type=5 "This integration adapter works with an orchestration item (a callout) to communicate synchronously with an external system. That is, you don't expect a delay before the external system sends the expected payload.")
- **XOMAsyncSystemInterface**: For asynchronous communication. That is, when you expect a delay before the external system responds with the requested information (though it responds right away with an acknowledgment). See: [XOMAsyncSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_xomasyncsysteminterface_235423.htm&release=264.0.0&type=5 "The XOMAsyncSystemInterface adapter works with an orchestration item (a callout) to communicate asynchronously with an external system. That is, the callout doesn't expect an immediate response from the external system.")
- The legacy adapter, called DefaultSystemInterface. Although this adapter works for orgs that have already adopted it, we don't recommend that you use it for any orgs that don't already use it.

- **[XOMAsyncSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_xomasyncsysteminterface_235423.htm&release=264.0.0&type=5)**  
    The XOMAsyncSystemInterface adapter works with an orchestration item (a callout) to communicate asynchronously with an external system. That is, the callout doesn't expect an immediate response from the external system.
- **[Methods Included with XOMAsyncSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_methods_included_with_xomasyncsysteminterface_235535.htm&release=264.0.0&type=5)**  
    Order Management comes with the XOMAsyncSystemInterface adapter. That adapter comes with the methods described here, which you can override to allow custom logic.
- **[XOMEnhancedSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_xomenhancedsysteminterface_235605.htm&release=264.0.0&type=5)**  
    This integration adapter works with an orchestration item (a callout) to communicate synchronously with an external system. That is, you don't expect a delay before the external system sends the expected payload.
- **[Methods Included with XOMEnhancedSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_methods_included_with_xomenhancedsysteminterface_235699.htm&release=264.0.0&type=5)**  
    Order Management comes with the XOMEnhancedSystemInterface adapter. That adapter comes with the methods described here, which you can override to allow custom logic.