---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20802d0b91a81a03a0cc44468beeb558cd8757e520c6568f398aed0d6206a859
title: Generic Events (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/generic-streaming-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/generic-streaming-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a07018b02dbd2d2c21a77be48d8e35f04aa3879e57d950cd0c16475164b46b4
products:
  - Salesforce Platform
---

# Generic Events (Legacy)

Use generic events to send custom notifications that aren’t tied to Salesforce data changes.

**important:** Generic Events is a legacy product. Salesforce no longer enhances Generic Events with new features and provides limited support for this product. Instead of Generic Events, consider using Platform Events. To learn about Platform Events, see the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm) and the [Platform Events Basics Trailhead module](https://trailhead.salesforce.com/content/learn/modules/platform_events_basics).

Use generic streaming when you want to send and receive custom notifications. Use generic streaming to:

-   Publish and receive arbitrary payloads in JSON without a predefined event schema
-   Broadcast notifications to a target set of users, specific teams, or your entire org
-   Send notifications for events that are external to Salesforce

To use generic events, you need:

-   A [StreamingChannel](https://developer.salesforce.com/docs/platform/api-streaming/reference/objects/streamingchannel.md) that defines the channel, with a name that is case-sensitive
-   One or more clients subscribed to the channel
-   The [Streaming Channel Push REST API](https://developer.salesforce.com/docs/platform/api-streaming/reference/resources/resources-push.md) REST API resource to monitor and invoke push events on the channel

**note:** StreamingChannel isn’t available for users in Experience Cloud sites, including Partner Community and Customer Community users. Also, StreamingChannel isn’t available in legacy Customer Portals.

-   **[Replay Generic Streaming Events with Durable Generic Streaming](https://developer.salesforce.com/docs/platform/api-streaming/guide/generic-streaming-intro-replay.md)**  


    A client can receive generic streaming events after it subscribes to a channel and as long as the Salesforce session is active. Events sent before a client subscribes to a channel or after a subscribed client disconnects from the Salesforce session are missed. However, a client can fetch the missed events within the 24-hour retention window by using Durable Generic Streaming.

-   **[Generic Streaming Quick Start](https://developer.salesforce.com/docs/platform/api-streaming/guide/generic-streaming-quick-start.md)**  

-   **[Generic Streaming Allocations](https://developer.salesforce.com/docs/platform/api-streaming/reference/limits-generic.md)**  


    These default allocations apply to consumers of generic streaming.

-   **[Reference: StreamingChannel](https://developer.salesforce.com/docs/platform/api-streaming/reference/objects/streamingchannel.md)**  

-   **[Reference: Streaming Channel Push REST API](https://developer.salesforce.com/docs/platform/api-streaming/reference/resources/resources-push.md)**  


