---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b7dae4ccae27134a3e47f565d5d77c39336a762a1c69ac58411725eeb36e381
title: Pub/Sub API and the Expanded Event Bus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/expanded-event-bus.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/expanded-event-bus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6c5f0ce091d239ab68ee5fe1e7bcb669f0cb068e826524242669d604136a9f
products:
  - Salesforce Platform
---
# Pub/Sub API and the Expanded Event Bus

Using Pub/Sub API, you can interface with the expanded and improved Salesforce event bus by publishing and subscribing to events. The event bus is a multitenant, multicloud event storage and delivery service based on a publish-subscribe model. The event bus is based on a time-ordered event log, which ensures that event messages are stored and delivered in the order that they’re received by Salesforce. Platform events and change data capture events are published to the event bus, where they’re stored for 72 hours. You can retrieve stored event messages from the event bus with Pub/Sub API. Each event message contains the Replay ID field, represented as `replay_id` in the protocol specification. It’s an opaque ID that identifies the event in the stream and enables replaying the stream after a specific replay ID.

The expanded event bus service is built outside the main Salesforce CRM stack, which powers Sales Cloud and Service Cloud, the original products of Salesforce. As a result, the API provides cross-cloud integration capabilities between Sales Cloud and Service Cloud and other Salesforce clouds, such as Marketing Cloud, Commerce Cloud, and Tableau Analytics. It also provides enhanced scalability and performance. Developers can focus on building event-driven apps that scale and integrate across various Salesforce clouds.

![Salesforce event bus](https://developer.salesforce.com/docs/media/salesforce-event-bus.png "Salesforce event bus")

**See Also**

- _Salesforce Architects Blog_: [The New Salesforce Event Bus](https://medium.com/salesforce-architects/the-new-salesforce-event-bus-f82165cb0585)
- _Salesforce Engineering Blog_: [How Apache Kafka Inspired Our Platform Events Architecture](https://engineering.salesforce.com/how-apache-kafka-inspired-our-platform-events-architecture-2f351fe4cf63)
