---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f6c8ad6ed2b4a26f88d96041159e817cce10c9a844535b306e32237e0e5b95
title: Subscribing to Platform Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13387b5b9aaae86392715a72e56c9560154f8e4a66c79cad301300f4617db395
products:
  - Salesforce Platform
---

# Subscribing to Platform Events

Receive platform events in processes, flows, Apex triggers, Pub/Sub API, or CometD clients.

-   **[Set Up Debug Logs for Event Subscriptions](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug.md)**  


    Debug logs for platform event triggers, event processes, and resumed flow interviews are created by Automated Process and are separate from their corresponding Apex code logs. For a platform event trigger with an overridden running user, debug logs are created by the specified user. The debug logs aren’t available in the Developer Console’s Log tab.

-   **[Subscribe to Platform Event Messages with Flows](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-flow.md)**  


    Launch flows or resume running instances of flows, called interviews, when platform event messages are received. Subscribed flows and interviews can receive event messages published through Apex, APIs, flows, and other processes. Flows and interviews provide an autosubscription mechanism.

-   **[Subscribe to Platform Event Messages with Processes](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-process.md)**  


    Processes built in Process Builder can subscribe to platform events and receive event messages published through Apex, APIs, flows, and other processes. Processes provide an autosubscription mechanism.

-   **[Subscribe to Platform Event Notifications with Apex Triggers](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-apex.md)**  


    Use Apex triggers to subscribe to events. You can receive event notifications in triggers regardless of how they were published—through Apex or APIs. Triggers provide an autosubscription mechanism. No need to explicitly create and listen to a channel in Apex.

-   **[Subscribe to Platform Event Notifications in a Lightning Component](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-lc.md)**  


    Subscribe to platform events with the `empApi` component in your Lightning web component or Aura component. The `empApi` component provides access to methods for subscribing to a streaming channel and listening to event messages.

-   **[Subscribe to Platform Event Notifications with Pub/Sub API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-pubsub-api.md)**  


    Use Pub/Sub API to subscribe to event messages in an external client to integrate your systems. Simplify your development by using one API to publish, subscribe, and retrieve the event schema. Based on gRPC and HTTP/2, Pub/Sub API enables efficient delivery of binary event messages in the Apache Avro format. You can control the volume of event messages received per Subscribe call based on event processing speed in the client.

-   **[Subscribe to Platform Event Notifications with CometD](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-cometd.md)**  


    Use CometD to subscribe to platform events in an external client.

-   **[Group Platform Events into One Stream with a Custom Channel](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-custom-channels.md)**  


    With a custom channel, you can receive a stream of event messages corresponding to one or more custom platform events, or Real-Time Event Monitoring events. For example, if you’ve defined platform events corresponding to orders for different regions, one client can subscribe to all those events and process them. Custom channels are supported in Pub/Sub API clients, CometD clients, and event relays only. You can also add filters to custom channels. By using only one client to subscribe to all events and using filters, your subscriptions are optimized.

-   **[Filter Your Stream of Platform Events with Custom Channels](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-section.md)**  


    Receive only the event messages that match a predefined filter on a custom channel. Create a channel, and configure it with a filter expression. Subscribers to the channel, including Pub/Sub API clients, Streaming API (CometD) clients, and event relays, receive a filtered stream of events. With fewer events delivered to subscribers, event processing is optimized. Also, subscribers make more efficient use of the event delivery allocation.

-   **[Obtain a Platform Event’s Subscribers](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers.md)**  


    View a list of all triggers or processes that are subscribed to a platform event by using the Salesforce user interface or the API.

-   **[Identify and Match Event Messages with the EventUuid Field](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-event-uuid.md)**  


    Delivered platform event messages include the `EventUuid` field, which identifies an event message. Use this field to match published and received event messages by comparing the universally unique identifiers (UUIDs) of the received events with the UUIDs returned in the SaveResult of publish calls. This way, you can find any event messages that aren’t delivered and republish them.


**See Also**  


-   [Decoupled Publishing and Subscription](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-considerations-decoupled-processes.md)

