---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3adf2c4eaf619f0de7a7ace6c0f86f1cd0d31d7bb5c18fe2c8496fe66d8ac269
title: Platform Events Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56604f0f84c5995455dfb4f8314f1aa7a804ed41f4ecc8249798d8995a768b36
products:
  - Salesforce Platform
---

# Platform Events Developer Guide

Use platform events to connect business processes in Salesforce and external apps through the exchange of real-time event data. Platform events are secure and scalable messages that contain data. Publishers publish event messages that subscribers receive in real time. To customize the data published, define platform event fields.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic and Lightning Experience|
|Available in: **Performance**, **Unlimited**, **Enterprise**, and **Developer** Editions|

-   **[Delivering Custom Notifications with Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-overview.md)**  


    Platform events are part of Salesforce’s enterprise messaging platform. The platform provides an event-driven messaging architecture to enable apps to communicate inside and outside of Salesforce. Before diving into platform events, take a look at what an event-based software system is.

-   **[Defining Your Custom Platform Event](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-define.md)**  


    Define a platform event and add custom fields.

-   **[Publishing Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish.md)**  


    After a platform event has been defined in your Salesforce org, publish event messages from a Salesforce app using processes, flows, or Apex or an external app using Salesforce APIs.

-   **[Subscribing to Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe.md)**  


    Receive platform events in processes, flows, Apex triggers, Pub/Sub API, or CometD clients.

-   **[Testing Your Platform Event in Apex](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-apex-tests.md)**  


    Add Apex tests to test platform event subscribers. Before you can package or deploy Apex code, including triggers, to production, it must have tests and sufficient code coverage. Add Apex tests to provide code coverage for your triggers.

-   **[Encrypting Platform Event Messages at Rest in the Event Bus](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-encryption.md#encrypting-platform-event-messages-at-rest-in-the-event-bus)**  


    For increased security, you can enable encryption of platform event messages while they’re stored in the event bus in a Shield Encryption org.

-   **[Monitor Platform Event Publishing and Delivery Usage](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-monitor-usage.md)**  


    To get usage data for event publishing and delivery to Pub/Sub API and CometD clients, `empApi` Lightning components, and event relays, query the PlatformEventUsageMetric object. In API 58.0 and later, enable and use Enhanced Usage Metrics to get granular usage data for various time segments. If Enhanced Usage Metrics isn’t enabled, usage data is available for the last 24 hours, ending at the last hour, and for historical daily usage. PlatformEventUsageMetric is available in API version 50.0 and later.

-   **[Platform Event Considerations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-extras.md)**  


    Learn about special behaviors related to defining, publishing, and subscribing to platform events. Learn how to test platform events. And get an overview of the various events that Salesforce offers.

-   **[Examples](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-examples.md)**  


    Check out platform event apps—an end-to-end example using flows, a Java client, and a sample app that covers a business scenario.

-   **[Reference](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-reference.md)**  


    The reference documentation for platform events covers an API object, Apex methods, limits, error codes, and standard platform events.


