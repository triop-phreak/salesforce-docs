---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c494f4b6ec85818cb4adf04e6aa5ac2e795fae441d66e9c94e3b80607eae755d
title: Route B2C Commerce Events to External Systems (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_event_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_event_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab59990dd52bb3d621119074a6cfc81b6099ac0507e8281bdbbcedcd86eb2ce
description: Configure connectors in Business Manager to send platform events, including sf.cc.order.placed, to your external systems. When a platform event doesn't represent the business event that you want to send, declare and send a custom event from your cartridge. B2C Commerce eventing, now generally available, was previously available as a pilot feature.
products:
  - Cross Cloud
release: "264"
---
# Route B2C Commerce Events to External Systems (Generally Available)

Configure connectors in Business Manager to send platform events, including `sf.cc.order.placed`, to your external systems. When a platform event doesn't represent the business event that you want to send, declare and send a custom event from your cartridge. B2C Commerce eventing, now generally available, was previously available as a pilot feature.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, configure a connector for the endpoint that receives events, and enable the event types that you want to send to it. To send a custom event, declare the event name in the cartridge package.json file and call `dw.event.EventManager` from a script.

#### See Also

- [_Salesforce Help_: Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&type=5&language=en_US)