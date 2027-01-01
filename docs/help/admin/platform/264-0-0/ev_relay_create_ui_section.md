---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d051080e8db5bd7f03f259eccb3491aea983630e5e731befc799ed39733d5c
title: Create an Event Relay in Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_create_ui_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_ui_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f271dc86db973e95bdc7e00849023fb725824d4d20d6f4c7c1983b700f477f24
description: After creating the prerequisite items, follow the steps in this section to create an event relay using a point-and-click interface in Setup.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create an Event Relay in Setup

After creating the prerequisite items, follow the steps in this section to create an event relay using a point-and-click interface in Setup.

Event relays are available in Tooling API and Metadata API. As an alternative to creating an event relay in Setup, you can create it using the API.

- **[Create an Event Relay](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_ui.htm&release=264.0.0&type=5)**  
    An event relay associates the channel in the Salesforce event bus with Amazon EventBridge using a named credential. The creation of the event relay results in a partner event source being created in Amazon EventBridge. The partner event source is created with a pending status.
- **[Activate the Partner Event Source in Amazon EventBridge](https://help.salesforce.com/s/articleView?id=platform.ev_relay_activate_eventbridge_bus.htm&release=264.0.0&type=5)**  
    Salesforce creates a partner event source in Amazon EventBridge in pending status after you create an event relay. Associate the event bus with the partner event source in EventBridge so that the event source is ready to receive events from Salesforce.
- **[Start the Event Relay](https://help.salesforce.com/s/articleView?id=platform.ev_relay_start_ui.htm&release=264.0.0&type=5)**  
    Change the event relay state in the Edit window.

#### See Also

- [_Tooling API Developer Guide_: EventRelayConfig](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_eventrelayconfig.htm)
- [_Metadata API Developer Guide_: EventRelayConfig](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_eventrelayconfig.htm)