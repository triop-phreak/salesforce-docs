---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6d743568bef392ef27a6e7165aef55b4efbe99c2b7c7dd250dc3a1aa7504369
title: Event Relay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86fc5b9c2f2eb3a65defe7cc231752ab93e00078dc7d0dbbb621b06a581cec97
description: Integrate your real-time events with Amazon Web Services (AWS). Use Event Relay to send platform events and change data capture events from Salesforce to Amazon EventBridge.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Relay

Integrate your real-time events with Amazon Web Services (AWS). Use Event Relay to send platform events and change data capture events from Salesforce to Amazon EventBridge.

- **[Get Started](https://help.salesforce.com/s/articleView?id=platform.get_started.htm&release=264.0.0&type=5)**  
    By using Event Relay in Salesforce with Amazon EventBridge in AWS, your Salesforce event-driven apps can use AWS services to process events or send events to third-party and SaaS integrations. You can also send platform events from AWS to Salesforce, where subscribers can process them using Salesforce Platform capabilities.
- **[Relay Events from Salesforce to Amazon EventBridge](https://help.salesforce.com/s/articleView?id=platform.ev_relay_events_section.htm&release=264.0.0&type=5)**  
    This section contains steps to create an event relay in Salesforce.
- **[Event Relay Statuses and Options](https://help.salesforce.com/s/articleView?id=platform.ev_relay_manage.htm&release=264.0.0&type=5)**  
    Check out information about event relay statuses and the error recovery option.
- **[Send Events from AWS Back to Salesforce Using an API Destination](https://help.salesforce.com/s/articleView?id=platform.ev_relay_send_event_to_salesforce.htm&release=264.0.0&type=5)**  
    An API destination is the target of a rule, and it enables you to route events to HTTP endpoints. Specifically, you can use an API destination to publish an event to Salesforce from EventBridge using REST API.