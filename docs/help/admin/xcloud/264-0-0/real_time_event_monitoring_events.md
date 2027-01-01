---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35734df18ade85dd4f2b54bab2ae2d579247d4b21b3247bc16d20c1a9af08500
title: Real-Time Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb202b5cb7bb28b9459f1cc31706fa6e20d8c9f20b71657fc6216550766e00b4
description: Subscribe to real-time Events published by Salesforce to monitor activity in your org. You can store the event data for auditing or reporting purposes. You can also create transaction security policies by using Condition Builder—a point-and-click tool—or Apex code. You can subscribe to this data from an external data system of your choice.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Real-Time Events

Subscribe to real-time Events published by Salesforce to monitor activity in your org. You can store the event data for auditing or reporting purposes. You can also create transaction security policies by using Condition Builder—a point-and-click tool—or Apex code. You can subscribe to this data from an external data system of your choice.

Real-Time events are captures in near real time. This means that there can be a minor delay from when the event occurred and when you can query it. You can monitor the near-real-time nature of your events. Take the average difference between the EventDate and the CreatedDate fields to see when your events were captured.

- **[Stream and Store Event Data](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_details.htm&release=264.0.0&type=5)**  
    Explore how you can use the objects in Real-Time Event Monitoring to stream and store event data.
- **[How Chunking Works with ReportEvent and ListViewEvent](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_chunking.htm&release=264.0.0&type=5)**  
    Chunking occurs when a report or list view execution returns many records and Salesforce splits the returned data into chunks.
- **[Salesforce Platform Events Connector (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_analyze.htm&release=264.0.0&type=5)**  
    The Salesforce Platform Event Connector lets organizations easily stream event data from Salesforce Real-Time Event Monitoring to Data 360. This helps analyze user patterns for proactive security and meeting compliance needs.
- **[Create Logout Event Triggers](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_create_logout_event_trigger.htm&release=264.0.0&type=5)**  
    If the LogoutEventStream object is available to your org, you can create Apex triggers that respond to security logout events from your org’s UI.