---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ac648f515d42ad374c7e1913937478740a2a449a2bc397047948476b0d7b20c
title: Filter Your Stream of Change Events with Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filter-section.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75be3cefbfeb7a5609a3cafba936bb3c8a69515af138828603ed7cf571a5288b
products:
  - Salesforce Platform
---

# Filter Your Stream of Change Events with Channels

Receive only the change event messages that match a predefined filter on a channel in subscribers. With fewer events delivered to subscribers, event processing is optimized. Also, subscribers make more efficient use of the event delivery allocation. This feature supports Pub/Sub API, CometD (Streaming API), and event relays but not Apex triggers.

**note:** If you use Government Cloud and your org was created before January 14, 2022, contact Salesforce to enable this feature. Government Cloud orgs created on or after January 14, 2022 have this feature enabled. This feature is available in all other clouds.

-   **[Change Event Filters](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filters.md)**  


    Filter a stream of change events by adding a filter expression on a channel member. A filter expression can contain Salesforce entity fields and event header fields, which are part of ChangeEventHeader. A change data capture channel can have one or more channel members, and each channel member can have its own filter.

-   **[Filter Expressions in Channel Members](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-add.md)**  


    Add a filter expression in a channel member that’s associated with a custom or the standard ChangeEvents channel. We recommend that you use a custom channel so that the filtered stream is isolated from the standard event stream and subscribers expect the stream to be filtered. The channel holds the filtered stream of events that match the filter expression for the specified change event.

-   **[Subscribe to the Channel and Receive the Filtered Event Stream](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-subscribe.md)**  


    After configuring the filter, subscribe to the channel, and receive the event messages that match the filter expression. The channel to subscribe to is `/data/ChannelName__chn`. Only Pub/Sub API and CometD clients support stream filtering. Because Apex triggers don’t support channels, you can’t use them to subscribe to filtered event streams.

-   **[Get Custom Channels and Channel Members](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-list-channels.md)**  


    You can find which channels and channel members are set up in your Salesforce org by performing SOQL queries through Tooling API.


**See Also**  


-   [Subscribe with Pub/Sub API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-pubsub-api.md)

