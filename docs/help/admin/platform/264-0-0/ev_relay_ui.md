---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af62b31172c54eecb476064a3c84f903cb0361b2e841c7456670c08ebd842254
title: Event Relays in Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e56b734de6f01c21b70af578dd2721cb0b1519403e4346ef319c69035c7f10ae
description: An event relay is a set of event configurations and a connection to a partner event source in Amazon EvenBridge. An event relay streams events from the Salesforce event bus to EventBridge. You can create an event relay in Setup.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Relays in Setup

An event relay is a set of event configurations and a connection to a partner event source in Amazon EvenBridge. An event relay streams events from the Salesforce event bus to EventBridge. You can create an event relay in Setup.

This image shows a list of event relays set up for various event channels, in Setup, in the Event Relays page.

![Event relays list view in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-running-paused-stopped.png)

## Event Relay Components

An event relay includes your AWS account information and a Salesforce event channel that you set up. The event relay status indicates whether the relay is running or is in another state (1). The event channel is the stream of events in the Salesforce event bus to be relayed to EventBridge (2). An event channel contains members for the events to stream. The number of members a channel contains is shown in the event relays list (3). A named credential contains your AWS account and AWS region information where to relay the events (4). After you create an event relay, Salesforce creates a corresponding partner event source in EventBridge.

![Event relay components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/event-relay-one-annotated-4-border.png)

## Monitor the Event Relay Execution in Setup

Check your event relay's execution status, the date, and time of the last relayed event, and any error message.

To view the status of all the event relays, check the Status column in the Event Relays page.

![The Status column shows in the event relays list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-error-list-view.png)

If the status is Error, you can view the error message on the event relay detail page by clicking the event relay.

To get the timestamp of the last event relayed to Amazon EventBridge, click the event relay and check out the Last Relayed field.

![The Last Relayed field on the detail page contains the timestamp of the last relayed event](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-last-relayed-field-annotated.png)