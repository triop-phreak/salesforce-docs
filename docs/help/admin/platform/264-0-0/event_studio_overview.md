---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e46233b532632d2c093ae558e2ef1f9e5f7bd6be56e7bb608263a36494f20808
title: Event Studio Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/event_studio_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.event_studio_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaba7b5fb243da9334d5f166518f7401d24ecaaf58a0341bcc2e524e7b26404e
description: Salesforce Eventing encompasses Platform Events and Change Data Capture. Event Studio allows you to track existing event publishing and consumption activity on your Salesforce Event Bus based on event publishers and event subscribers.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Studio Overview

Salesforce Eventing encompasses Platform Events and Change Data Capture. Event Studio allows you to track existing event publishing and consumption activity on your Salesforce Event Bus based on event publishers and event subscribers.

The Event Studio page demystifies event activity with a clear view into how events operate within your Salesforce org. It provides tools to assess the health of your org's eventing integrations and proactively identify and debug potential production issues.

Event Publishers: These entities generate and send events onto the Salesforce Event Bus. Understand how various components, such as flows, Apex, and different API calls (Pub/ Sub, REST, Bulk, SOAP), contribute to your event publish entitlements.

Event Subscribers: These entities listen for and consume events from the Event Bus. Monitor how external subscribers, such as Event Relays, Streaming API, Pub/Sub API, and Lightning Web Components count against your event delivery entitlements. You can also view delivery usage from the Apex internal subscriber. Note that Apex events don’t count against your delivery allocation.

With visibility into your eventing ecosystem, you can,

- Quickly spot anomalies such as publish spikes, slow subscribers, or clients caught in resubscribe loops, enabling timely debugging of production issues.
- Gain a clear understanding of your usage against entitlements, which helps you manage resources better and facilitates clearer conversations about add-on licenses.
- Have greater confidence and trust in eventing services.

- **[View Event Publishers and Subscribers](https://help.salesforce.com/s/articleView?id=platform.event_studio_view.htm&release=264.0.0&type=5)**  
    Track existing event publishing and consumption metrics on your Salesforce Event Bus based on event publishers and event subscribers.
- **[Build with Events](https://help.salesforce.com/s/articleView?id=platform.build_with_events.htm&release=264.0.0&type=5)**  
    Monitor the performance of your event subscribers.