---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ff5568d91db2a0e7b3281e69cc4f3c74936892ceaf2314f02c618db3bc8c8c2
title: Filter Your Stream of Platform Events with Custom Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-section.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8310ad4a7228d842a279b488dfe209b8f93b5732923b29f7f69457c28987dbe
products:
  - Salesforce Platform
---

# Filter Your Stream of Platform Events with Custom Channels

Receive only the event messages that match a predefined filter on a custom channel. Create a channel, and configure it with a filter expression. Subscribers to the channel, including Pub/Sub API clients, Streaming API (CometD) clients, and event relays, receive a filtered stream of events. With fewer events delivered to subscribers, event processing is optimized. Also, subscribers make more efficient use of the event delivery allocation.

**note:** -   This feature is supported for high-volume custom platform events that you define. It isn’t supported for legacy standard-volume custom platform events or standard platform events, such as real-time event monitoring events.
-   This feature is supported in Pub/Sub API and Streaming API (CometD) subscribers but not in other types of subscribers, such as Apex triggers, flows, and processes.
-   If you use Government Cloud and your org was created before January 14, 2022, contact Salesforce to enable this feature. Government Cloud orgs created on or after January 14, 2022 have this feature enabled. This feature is available in all other clouds.

-   **[Platform Event Filters](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filters.md)**  


    Using Tooling API or Metadata API, an administrator with the Customize Application permission can configure a complex filter expression that contains multiple fields.

-   **[Filter Expressions in Channel Members](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-add.md)**  


    Add a filter expression in a channel member that’s associated with a custom channel. The channel member associates a custom platform event with the channel and specifies the filter expression. The channel holds the filtered stream of event messages that match the filter expression for the specified custom platform event.

-   **[Subscribe to the Channel and Receive the Filtered Event Stream](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-subscribe.md)**  


    After configuring the filter, subscribe to the channel and receive the event messages that match the filter expression. Only Pub/Sub API and CometD clients support stream filtering. Because Apex triggers, flows, and processes don’t support custom channels, you can’t use them to subscribe to filtered event streams.

-   **[Get Custom Channels and Channel Members](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-list-channels.md)**  


    You can find which channels and channel members are set up in your Salesforce org by performing SOQL queries through Tooling API.


**See Also**  


-   [Subscribe to Platform Event Notifications with CometD](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-cometd.md)
-   [Subscribe to Platform Event Notifications with Pub/Sub API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-pubsub-api.md)

