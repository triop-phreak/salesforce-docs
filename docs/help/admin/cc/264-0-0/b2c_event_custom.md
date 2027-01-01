---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e0c2364d469ed5226e0b3c6934ad3ceb8a2f5c93b076c2f28b9fa1456e677c5
title: Declare and Send a Custom Event in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245bc140bdc123d363e913c4871f34e718917fa038822da52718d7f7d3d00ea3
description: Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Declare and Send a Custom Event in B2C Commerce

Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

**Available in:** B2C Commerce release 26.10 and later.

Use a custom event when a platform event doesn't cover the moment you need to notify an external system. You declare the event name in the cartridge, send a message from a controller, job, or hook, and route it in Business Manager the same way you route a platform event.

Each custom event can be routed for one site or for the organization. The event keeps the site context that exists when you send it.

- Controllers, hooks, and site job steps include the site ID. Both a site route and an organization route can match.
- Organization job steps omit the site ID. Only an organization route matches.

`sendEvent` doesn't require a site context.

If you remove an event from `package.json` and a connector is still mapped to that name, Business Manager keeps the route and shows a warning. The route isn't deleted, so you can point it at a replacement event.

1. Add an `events` array to the cartridge `package.json`, next to the hooks entry.
    
    Business Manager lists every event declared on the active cartridge path. A third-party cartridge can declare and send an event without a separate setup step. Deploy the cartridge to add an event. Remove the entry and redeploy to delete it.
    
    ```json
    
    {
      "hooks": "./hooks.json",
      "events": ["com.mycustomer.checkout.abandoned", "com.mycustomer.order.confirmed"]
    }
    ```
    
    For the reserved prefixes and naming guidance, see [Custom Event Limits and Error Behavior](https://help.salesforce.com/s/articleView?id=cc.b2c_custom_event_limits_and_error_behavior.htm&release=264.0.0&type=5 "Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.").
2. Send custom events by using `dw.event.EventManager`.
    
    Both methods queue the event and return without waiting for the webhook. If no route is configured, `sendEvent` does nothing and doesn't throw an error.
    
    - `sendEvent(String eventName, String message)` queues the event immediately, including when the surrounding transaction later rolls back. Use this method for notifications that still go out if the operation fails.
    - `sendEventOnCommit(String eventName, String message)` queues the event when the current transaction commits. If the transaction rolls back, the event is discarded. Calling this method outside a transaction throws an error. Use this method when the event depends on data that you just saved, such as an order confirmation.
    
    The message is an opaque string. Send JSON. B2C Commerce doesn't parse or validate the message body. For the size limit and error conditions, see [Custom Event Limits and Error Behavior](https://help.salesforce.com/s/articleView?id=cc.b2c_custom_event_limits_and_error_behavior.htm&release=264.0.0&type=5 "Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.").
    
    Custom events use the same HTTP headers as platform events. See [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type."). `x-sf-cc-event-id` is the event name you declared.
3. Map the event to a connector in Business Manager.
    
    After you deploy the cartridge, the event appears in Business Manager with the platform events. Choose an existing connector for it the same way you turn on a platform event. For the mapping steps, see [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.").

#### See Also

- [Custom Event Limits and Error Behavior](https://help.salesforce.com/s/articleView?id=cc.b2c_custom_event_limits_and_error_behavior.htm&release=264.0.0&type=5 "Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.")
- [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")
- [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.")