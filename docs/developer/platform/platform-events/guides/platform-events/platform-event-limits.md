---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f0ec571108a280df7571541f33978bca80367bf2991730366f44f593584484
title: Platform Event Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-event-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f52bf2d50d4d7068cfc6fa1753dbc502455b2102c3046f6856bcc536a975ae0c
products:
  - Salesforce Platform
---

# Platform Event Allocations

Learn about the allocations available for platform event definitions, publishing and subscribing to platform events, and event delivery in Pub/Sub API clients, CometD clients, `empApi` Lightning components, and event relays.

**tip:** Setup with Agentforce can help you manage platform event usage more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm) and [Events in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_events.htm).

-   **[Which Type of Platform Events Do Allocations Apply to?](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-which-events.md)**  


    Platform events can be custom events, which are platform events that you define, or standard events, which are the events that Salesforce defines, including Real-Time Event Monitoring events.

-   **[Common Platform Event Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-common.md)**  


    Common allocations include allocations for platform event definitions, concurrent CometD clients, and allocations for processes and flows. The common allocations apply to standard-volume and high-volume platform events.

-   **[Default Platform Event Allocations for Event Publishing and Delivery](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-default.md)**  


    If your org has no add-on licenses, default allocations apply for event publishing and delivery that can’t be exceeded. The default allocations are enforced to ensure fair sharing of resources in the multitenant environment and to protect the service.

-   **[Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-entitlement.md)**  


    To increase your event delivery allocation for Pub/Sub API, CometD, `empApi` Lightning components, and event relays, purchase an add-on for additional platform events. The add-on moves your event delivery usage to a monthly usage-based entitlement model and allows for spikes in usage. To purchase an add-on, contact your Salesforce Account Representative.

-   **[Monitor Event Usage Against Your Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-monitor.md)**  


    Check your event publishing and delivery usage and maximum allocation in Setup, or using REST API or Apex.

-   **[Monitor Hourly Event Delivery Usage with REST API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-hourly.md)**  


    Get the hourly delivery usage by periodically retrieving the daily event delivery usage using REST API.

-   **[Monitor Event Usage with SOQL Queries by Using PlatformEventUsageMetric](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-usage-metric.md)**  


    Perform a SOQL query on PlatformEventUsageMetric to get visibility into your event usage and usage trends. With enhanced usage metrics, you can view separate and combined metrics for platform events and change data capture events. Break down usage metrics by event name, client ID, event type, and usage type, and get usage data by granular time segments. PlatformEventUsageMetric data is available for CometD and Pub/Sub API clients, `empApi` Lightning components, and event relays.

-   **[Standard-Volume Platform Event Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-svpe.md)**  


    ﻿These allocations are for standard-volume events defined in API version 44.0 and earlier.


**See Also**  


-   [Considerations for Publishing and Subscribing to Platform Events with Apex and APIs](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-api-considerations.md)
-   [Apex Publish Callback Limits](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-limits.md)
-   [*Change Data Capture Developer Guide*: Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm)

