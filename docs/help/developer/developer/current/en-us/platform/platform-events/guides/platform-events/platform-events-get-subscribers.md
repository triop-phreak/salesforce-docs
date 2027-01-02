---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8914cedcd94fec16b6dcc732bfbff8ed6bccffb78b69638988935428a898ff0
title: Obtain a Platform Event’s Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-get-subscribers.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4333979854fe22998197a1d40c19aedeaa2134ddf8bb1dc09d101043ce7a7001
products:
  - Salesforce Platform
---

# Obtain a Platform Event’s Subscribers

View a list of all triggers or processes that are subscribed to a platform event by using the Salesforce user interface or the API.

**note:** CometD and Pub/Sub API subscribers to a platform event channel aren’t exposed in the user interface or the API. Flow Pause element subscribers to a platform event aren’t returned in Metadata API.

-   **[View and Manage an Event’s Subscribers on the Platform Event’s Detail Page](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers-apex.md)**  


    View the triggers, flows, and processes that are subscribed to a platform event in the Subscriptions related list. Manage subscriptions for Apex triggers.

-   **[Obtain Processes That Subscribe to a Platform Event in Metadata API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers-process.md)**  


    Use Metadata API to retrieve all processes subscribed to a platform event.

-   **[Obtain an Event’s Subscribers by Querying EventBusSubscriber](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-eventbussubscriber.md)**  


    The EventBusSubscriber standard object contains information about the trigger and process subscribers of all platform events. You can query this object using SOQL.


