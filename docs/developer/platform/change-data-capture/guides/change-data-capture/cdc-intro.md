---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c091f7418be51f23cd543e83fb6637185cd6323aed7913ee4144ee56f8c5b56
title: Change Data Capture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c470628f8a3bc28c3c2b6d925a0bd087daf38cc4a68dcde45e5b9ccbeed08ffd
products:
  - Salesforce Platform
---

# Change Data Capture

Receive near-real-time changes of Salesforce records, and synchronize corresponding records in an external data store. Change Data Capture publishes change events, which represent changes to Salesforce records. Changes include creation of a new record, updates to an existing record, deletion of a record, and undeletion of a record.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

-   **[Keep Your External Data Current with Change Data Capture](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-what.md)**  


    Use Change Data Capture to update data in an external system instead of doing periodic exports and imports of data or repeated API calls. Capturing changes with Change Data Capture event notifications ensures that your external data can be updated in real time and stays fresh.

-   **[Change Event Message Structure](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-message-structure.md)**  


    A change event message contains header fields and record fields.

-   **[Merged Change Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-merged-events.md)**  


    For efficiency, sometimes change events for one transaction are merged into one event if the same change occurred in multiple records of the same object type during one second.

-   **[Other Types of Change Events: Gap and Overflow Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events.md)**  


    Other types of change events are provided to handle special situations, such as capturing changes not caught in the Salesforce application servers, or handling high loads of changes.

-   **[Subscribe to Change Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe.md)**  


    Learn about subscribing to change events including subscription channels, subscription methods, and required permissions.

-   **[Monitor Change Event Publishing and Delivery Usage](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-monitor-usage.md)**  


    To get usage data for event publishing and delivery to CometD and Pub/Sub API clients, `empApi` Lightning components, and event relays, query the PlatformEventUsageMetric object. In API 58.0 and later, enable and use Enhanced Usage Metrics to get granular usage data for various time segments. If Enhanced Usage Metrics isn’t enabled, usage data is available for the last 24 hours, ending at the last hour, and for historical daily usage. PlatformEventUsageMetric is available in API version 50.0 and later.

-   **[Security Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-considerations.md)**  


    Learn about the user permissions required for subscription, field-level security, and Shield Platform Encryption.

-   **[Change Event Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-considerations.md)**  


    Keep in mind change event considerations and allocations when subscribing to change events.

-   **[Standard Object Notes](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects.md)**  


    Learn about the characteristics of change events for some standard objects and the fields included in the event messages.

-   **[Change Events for Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/change-events-for-fields.md)**  


    Learn about the change event characteristics for fields.


**See Also**  


-   [*Trailhead*: Change Data Capture Basics](https://trailhead.salesforce.com/content/learn/modules/change-data-capture)

