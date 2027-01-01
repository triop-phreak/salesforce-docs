---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b02ba83a164132f4e290ab05bcfee708ab53c8365c63c9c33a50dfcc2f04ea97
title: Custom Event Limits and Error Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_custom_event_limits_and_error_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_custom_event_limits_and_error_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3ab2d1874d73e01e1115ebc776860985f3e016e09499dc404d41f84b476152f
description: Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Custom Event Limits and Error Behavior

Look up the reserved event name prefixes, message size limit, retry behavior, and error conditions that apply when you declare and send custom events.

## Reserved Prefixes and Naming

The prefixes `demandware.`, `dw.`, and `sf.` are reserved for platform events. You can't declare those prefixes in a cartridge, and you can't send them with `EventManager`. Use a reverse-domain name, such as `com.mycustomer.checkout.abandoned`. B2C Commerce doesn't enforce that pattern. If two cartridges declare the same name, the webhook receiver can't tell which cartridge sent the event unless the message body says so.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Message Size

The maximum size is 128 KB. A larger message throws an error before B2C Commerce queues the event. Sending an event name that isn't declared in any loaded `package.json` also throws an error.

## Delivery and Limits

Custom event delivery is asynchronous and best-effort. B2C Commerce retries a failed webhook up to five times. If the event is rejected before it's queued, it isn't stored for replay. Platform events don't count toward custom-event limits.

Salesforce limits how many custom events an instance can send per minute and how many a single storefront request can send. If a request exceeds a limit, or if the internal queue is full, `sendEvent` throws an error and the event isn't queued.

| Condition | Result |
| --- | --- |
| Event isn't declared in any `package.json` | Throws an error |
| Event is declared on another site's cartridge path, not the current site | The event is accepted |
| Message is larger than 128 KB | Throws an error |
| `sendEventOnCommit` is called outside a transaction | Throws an error |
| Event is declared, but no route is configured | No event is sent, and no error is thrown |
| Queue is full, or a rate limit is exceeded | Throws an error |
| Webhook delivery fails | B2C Commerce retries up to five times and logs the failure |

To declare and send custom events, see [Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5 "Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.").

#### See Also

- [Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5 "Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")