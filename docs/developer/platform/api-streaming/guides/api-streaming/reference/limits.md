---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d337024fa5800cea21b814e49479962aa8aef11be455bda79902275ca641f63
title: PushTopic Streaming Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/reference/limits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b021c89f456589cd02db0ccd58dc5fb312cb8ddf51b157d74ec7d0aada1d4eb8
products:
  - Salesforce Platform
---

# PushTopic Streaming Allocations

These default allocations apply to consumers of PushTopic Streaming in all API versions.

|Description|Performance and Unlimited Editions|Enterprise Edition|All other supported editions|
|-----------|----------------------------------|------------------|----------------------------|
|Maximum number of topics (PushTopic records) per org|100|50|40|
|Maximum number of concurrent clients (subscribers) across all channels and for all event types|2,000|1,000|20|
|Maximum number of delivered event notifications within a 24-hour period, shared by all CometD clients|1,000,000|200,000|50,000 (10,000 for free orgs)|
|Socket timeout during connection (CometD session)|110 seconds|110 seconds|110 seconds|
|Timeout to reconnect after successful connection (keepalive)|40 seconds|40 seconds|40 seconds|
|Maximum length of the SOQL query in the `Query` field of a PushTopic record|1,300 characters|1,300 characters|1,300 characters|
|Maximum length for a PushTopic name|25 characters|25 characters|25 characters|

**note:** For free orgs, the maximum number of events within a 24-hour period is 10,000. Free orgs include Developer Edition orgs and trial orgs (all editions), such as partner test and demo orgs created through the Environment Hub. Sandboxes get the same allocations as their associated production orgs.

If you exceed the default event delivery allocation, you receive this error: `403::Organization total events daily limit exceeded`. The error is returned in the Bayeux `/meta/connect` channel when a CometD subscriber first connects or in an existing subscriber connection. For more information, see [Streaming API Error Codes](https://developer.salesforce.com/docs/platform/api-streaming/using/streaming-error-codes.md). PushTopic event notifications that are generated after exceeding the allocation are stored in the event bus. You can retrieve stored event messages as long as they are within the retention window of 24 hours.

If you have scenarios that warrant an increase in the number of delivered event notifications within a 24-hour period, contact Salesforce.

**See Also**  


-   [Monitoring Event Usage](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-monitoring-events-usage.md)

